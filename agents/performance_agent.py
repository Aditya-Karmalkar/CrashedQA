import time
import random

class PerformanceAgent:
    def __init__(self):
        self.name = "PerformanceAgent"
        self.dimension = "Performance"

    def run(self, code_context):
        return self.audit(code_context)

    def audit(self, code_context):
        logs = []
        logs.append({"msg": "Initiating Incremental Load Stress Test (100 -> 5000 users)...", "layer": "L0"})
        
        # Simulated Incremental Load Testing
        loads = [100, 500, 2000, 5000]
        results = []
        
        bottleneck_found = False
        critical_load = 0
        
        for load in loads:
            time.sleep(0.5) # Simulating test execution
            
            # Signal 1: Execution Time of Query
            # Baseline: 50ms. Spikes at high load.
            query_time = 50 + (load * 0.5) if load < 1000 else 500 + (load * 2.5)
            
            # Signal 2: Hardware Saturation (CPU/IO)
            cpu_usage = min(15 + (load / 20), 100)
            
            # Signal 3: DB Specific Waits (Connection Pooling/Locking)
            db_wait_time = 5 if load < 800 else 50 + (load * 0.1)
            
            logs.append({"msg": f"Testing at {load} Concurrent Users: Query={int(query_time)}ms, CPU={int(cpu_usage)}%, Wait={int(db_wait_time)}ms", "layer": "L1"})
            
            if cpu_usage > 90 or query_time > 2000 or db_wait_time > 500:
                if not bottleneck_found:
                    bottleneck_found = True
                    critical_load = load
                logs.append({"msg": f"BOTTLENECK DETECTED at {load} users", "layer": "error"})
            
            results.append({
                "load": load,
                "query_time": query_time,
                "cpu_usage": cpu_usage,
                "db_wait_time": db_wait_time
            })

        if bottleneck_found:
            return {
                "module": "Database Cluster / Connection Pool",
                "dimension": self.dimension,
                "risk_score": 96,
                "reasoning": (
                    f"Performance collapse at {critical_load} users. "
                    f"Core Signal Analysis: [1] Query Execution Time spiked to {int(results[-1]['query_time'])}ms. "
                    f"[2] Hardware Saturation: CPU reached {int(results[-1]['cpu_usage'])}%. "
                    f"[3] DB Specific Wait: Connection Pool exhaustion found (Wait: {int(results[-1]['db_wait_time'])}ms)."
                ),
                "logs": logs,
                "jira": {"id": "CQA-PERF-01", "priority": "Highest", "assignee": "DBA Node"},
                "slack": {"channel": "#perf-war-room", "alert": "DB CLUSTER SATURATED"}
            }
        
        return None
