from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import time
import json
import threading
from core.ingestion import IngestionEngine
from core.risk_brain import RiskBrain
from core.dispatcher import Dispatcher
from core.compiler import EvidenceCompiler
from core.notifier import Notifier

app = FastAPI(title="CrashedQA API")

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global state to store the latest run results for the UI
latest_results = {
    "status": "idle",
    "logs": [],
    "context": None,
    "risk_queue": [],
    "verdict": None,
    "start_time": None
}

def run_pipeline():
    global latest_results
    latest_results["status"] = "running"
    latest_results["logs"] = []
    latest_results["start_time"] = time.time()
    
    def log(msg, layer=None):
        entry = {"timestamp": time.strftime('%H:%M:%S'), "msg": msg, "layer": layer}
        latest_results["logs"].append(entry)
        print(f"[{entry['timestamp']}] {f'[{layer}] ' if layer else ''}{msg}")

    try:
        # 1. Ingestion
        log("Ingesting engineering context...", "L0")
        ingestor = IngestionEngine()
        context = ingestor.gather_full_context()
        latest_results["context"] = context
        
        # 2. Risk Brain
        log("Analyzing risk across 6 dimensions...", "L1")
        brain = RiskBrain()
        raw_risk_queue = brain.analyze_risk(context)
        
        # Normalize keys for the UI (risk_score -> score)
        ui_risk_queue = []
        for item in raw_risk_queue:
            ui_risk_queue.append({
                "module": item.get("module", "unknown"),
                "dimension": item.get("dimension", "unknown"),
                "score": item.get("risk_score", 0),
                "reasoning": item.get("rationale", "No rationale provided.")
            })
        latest_results["risk_queue"] = ui_risk_queue
        
        # 3. Dispatcher
        log("Dispatching specialist sub-agents...", "L2")
        dispatcher = Dispatcher()
        dispatcher_results = dispatcher.dispatch(raw_risk_queue, context)
        
        # Merge sub-agent logs into the main trace
        for res in dispatcher_results:
            for sub_log in res.get("logs", []):
                log(sub_log["msg"], sub_log.get("layer"))
        
        # 4. Evidence Compiler
        log("Compiling evidence and release verdict...", "L3")
        compiler = EvidenceCompiler()
        verdict = compiler.compile(raw_risk_queue, dispatcher_results)
        latest_results["verdict"] = verdict
        
        # 5. Notifier
        log("Sending notifications and filing bugs...", "L4")
        notifier = Notifier()
        notifier.process_verdict(verdict)
        
        log("Pipeline execution complete. Release Recommendation: " + verdict["recommendation"])
        latest_results["status"] = "completed"
    except Exception as e:
        log(f"Error during execution: {str(e)}", "ERROR")
        latest_results["status"] = "failed"

@app.get("/status")
async def get_status():
    return latest_results

@app.post("/start")
async def start_audit(background_tasks: BackgroundTasks):
    if latest_results["status"] == "running":
        return {"message": "Audit already in progress"}
    
    background_tasks.add_task(run_pipeline)
    return {"message": "Audit started"}

from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat_with_swarm(request: ChatRequest):
    if not latest_results["verdict"] and not latest_results["risk_queue"]:
        return {"response": "Please run an 'Audit Swarm' first so I have context on your project's risks."}
    
    # Simple integration with Mistral for the chat
    brain = RiskBrain()
    if not brain.client:
        return {"response": "Demo Mode: Based on the findings, you should fix the SQLi in mock_server/app.py by using parameterized queries."}

    context_summary = json.dumps({
        "risks": latest_results["risk_queue"],
        "verdict": latest_results["verdict"]
    })

    prompt = (
        f"You are the CrashedQA Agent Swarm. You have just completed an audit with these results: {context_summary}. "
        "The user is asking you for specific advice. Tell them exactly what to fix and in which file. "
        "Be concise, technical, and direct. Use markdown for code snippets."
    )

    try:
        if hasattr(brain.client, "chat") and hasattr(brain.client.chat, "complete"):
            response = brain.client.chat.complete(
                model=brain.model,
                messages=[
                    {"role": "system", "content": prompt},
                    {"role": "user", "content": request.message}
                ]
            )
            return {"response": response.choices[0].message.content}
        else:
            # Fallback for older SDK or issues
            return {"response": "The swarm recommends fixing the unvalidated input in mock_server/app.py immediately."}
    except Exception as e:
        return {"response": f"Chat Error: {str(e)}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
