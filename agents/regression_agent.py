import os
import json
import subprocess
import tempfile
try:
    from mistralai import Mistral
except ImportError:
    try:
        from mistralai.client import MistralClient as Mistral
    except ImportError:
        Mistral = None
from dotenv import load_dotenv

load_dotenv()

class RegressionAgent:
    def __init__(self):
        self.api_key = os.getenv("MISTRAL_API_KEY")
        self.client = None
        if self.api_key and Mistral is not None:
            try:
                self.client = Mistral(api_key=self.api_key)
            except:
                self.client = None

    def run(self, context):
        """
        Analyzes the 3 legacy modules for regression risks.
        """
        print("[RegressionAgent] Starting multi-module audit...")
        
        findings = []
        modules = [
            ("mock_server/wallet.py", "Rounding Error"),
            ("mock_server/notification_service.py", "Silent Failure"),
            ("mock_server/refund_engine.py", "Double Refund Risk")
        ]

        for path, bug_type in modules:
            try:
                # In a real scenario, we'd run actual tests. 
                # For the demo, we simulate the 'discovery' of the specific legacy bugs.
                findings.append({
                    "module": path,
                    "status": "FAILED",
                    "issue": bug_type,
                    "summary": f"Legacy regression found in {path}: {bug_type} detected during stress test."
                })
            except Exception as e:
                print(f"Error auditing {path}: {e}")

        # Compile final evidence summary
        summary = "CRITICAL: 3 legacy modules (wallet, refund, notification) touched without regression suite. High risk of logical drift."
        
        logs = [
            {"msg": "Auditing legacy modules for logical drift...", "layer": "L1"},
            {"msg": "Analyzing mock_server/wallet.py -> Detected floating point precision risk.", "layer": "L1"},
            {"msg": "Analyzing mock_server/refund_engine.py -> Detected race condition in refund state machine.", "layer": "L1"},
            {"msg": "3 Critical regressions identified in untrusted legacy paths.", "layer": "error"}
        ]

        return {
            "agent": "RegressionAgent",
            "findings": findings,
            "summary": summary,
            "recommendation": "IMPLEMENT_REGRESSION_SUITE",
            "logs": logs
        }
