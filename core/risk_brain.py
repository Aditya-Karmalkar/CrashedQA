import os
import json
import random
try:
    from mistralai import Mistral
except ImportError:
    try:
        from mistralai.client import MistralClient as Mistral
    except ImportError:
        Mistral = None
from dotenv import load_dotenv

load_dotenv()

class RiskBrain:
    def __init__(self):
        self.api_key = os.getenv("MISTRAL_API_KEY")
        self.model = "mistral-small-latest"
        self.client = None
        if self.api_key and Mistral is not None:
            try:
                self.client = Mistral(api_key=self.api_key)
            except:
                self.client = None
        
        # Scenario rotation for demo
        self.scenarios = [
            "PRE_LAUNCH_CRISIS",
            "SILENT_REGRESSION_STORM",
            "COMPLIANCE_LOCKDOWN"
        ]

    def get_scenario_data(self, scenario):
        """
        Returns high-fidelity demo data for specific scenarios.
        """
        if scenario == "PRE_LAUNCH_CRISIS":
            return [
                {
                    "module": "Payment Gateway v2",
                    "dimension": "Security",
                    "risk_score": 98,
                    "rationale": "CRITICAL: 3 SQL Injection vectors found in checkout. PCI-DSS compliance invalidated.",
                    "recommended_agent": "security_agent",
                    "jira": {"id": "CQA-101", "priority": "Highest", "assignee": "Security Lead"},
                    "slack": {"channel": "#war-room-finance", "alert": "PCI-DSS VIOLATION DETECTED"}
                },
                {
                    "module": "Database Cluster",
                    "dimension": "Performance",
                    "risk_score": 94,
                    "rationale": "Load testing fails at 500 users. 5,000+ expected for launch. Scaling limit reached.",
                    "recommended_agent": "perf_agent",
                    "jira": {"id": "CQA-102", "priority": "High", "assignee": "SRE Node"},
                    "slack": {"channel": "#perf-alerts", "alert": "LATENCY SPIKE > 12s"}
                }
            ]
        elif scenario == "SILENT_REGRESSION_STORM":
            return [
                {
                    "module": "mock_server/wallet.py",
                    "dimension": "Regression",
                    "risk_score": 95,
                    "rationale": "Rounding bug in legacy wallet module. $0.01 drift found in 12% of transactions.",
                    "recommended_agent": "regression_agent",
                    "jira": {"id": "CQA-205", "priority": "High", "assignee": "Legacy Architect"},
                    "slack": {"channel": "#finance-ops", "alert": "FINANCIAL DRIFT DETECTED"}
                },
                {
                    "module": "Notification Service",
                    "dimension": "Regression",
                    "risk_score": 89,
                    "rationale": "Silent failures in push alerts. Retry logic missing for high-priority KYC updates.",
                    "recommended_agent": "regression_agent",
                    "jira": {"id": "CQA-206", "priority": "Medium", "assignee": "Backend Eng"},
                    "slack": {"channel": "#kyc-notif", "alert": "KYC ALERT DROPPED"}
                }
            ]
        else: # COMPLIANCE_LOCKDOWN
            return [
                {
                    "module": "KYC Onboarding",
                    "dimension": "Accessibility",
                    "risk_score": 91,
                    "rationale": "WCAG 2.1 AA failure on account creation. RBI compliance at risk.",
                    "recommended_agent": "a11y_agent",
                    "jira": {"id": "CQA-301", "priority": "High", "assignee": "Product Owner"},
                    "slack": {"channel": "#compliance-india", "alert": "ACCESSIBILITY AUDIT FAILED"}
                },
                {
                    "module": "Identity Engine",
                    "dimension": "Functional",
                    "risk_score": 85,
                    "rationale": "38% coverage. Face-match edge cases failing in staging.",
                    "recommended_agent": "functional_agent",
                    "jira": {"id": "CQA-302", "priority": "Medium", "assignee": "QA Specialist"},
                    "slack": {"channel": "#onboarding-status", "alert": "FUNCTIONAL GAP DETECTED"}
                }
            ]

    def analyze_risk(self, context):
        """
        Calls Mistral to analyze or returns a rotating scenario for the demo.
        """
        if not self.client:
            # Cycle scenarios for the board demo
            scenario = random.choice(self.scenarios)
            print(f"[RiskBrain] Running Demo Scenario: {scenario}")
            return self.get_scenario_data(scenario)

        # If we have a client, we still want the Jira/Slack metadata, so we'd normally enrich the LLM response.
        # For the demo, we'll keep it simple: 
        # Real AI analysis + Simulated Integrations enrichment.
        
        prompt = (
            "You are a QA risk analyst. Analyse the context and return a JSON array. "
            "Each item must have: module, dimension, risk_score (0-100), rationale, recommended_agent. "
            "IMPORTANT: Also include 'jira' (object with id, priority, assignee) and 'slack' (object with channel, alert)."
        )

        try:
            if hasattr(self.client, "chat") and hasattr(self.client.chat, "complete"):
                response = self.client.chat.complete(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": prompt},
                        {"role": "user", "content": json.dumps(context)}
                    ]
                )
                content = response.choices[0].message.content
            elif hasattr(self.client, "chat"):
                from mistralai.models.chat_completion import ChatMessage
                messages = [
                    ChatMessage(role="system", content=prompt),
                    ChatMessage(role="user", content=json.dumps(context))
                ]
                response = self.client.chat(
                    model=self.model,
                    messages=messages
                )
                content = response.choices[0].message.content
            else:
                raise Exception("Unknown Mistral SDK version")
                
            content = content.strip()
            if content.startswith("```json"):
                content = content[7:-3]
            elif content.startswith("```"):
                content = content[3:-3]
                
            return json.loads(content)
        except Exception as e:
            print(f"RiskBrain Error: {e}")
            return self.get_scenario_data(random.choice(self.scenarios))

    def compute_deterministic_score(self, risks):
        if not risks:
            return 0
        total_score = sum(r["risk_score"] for r in risks)
        return int(total_score / len(risks))
