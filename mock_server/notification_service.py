import time

def send_alert(user_id: str, message: str):
    """
    Simulates sending a push notification.
    LEGACY BUG: No retry logic on network failure; fails silently 15% of the time.
    """
    # Simulate a network flakiness bug
    import random
    if random.random() < 0.15:
        # Silent failure - no exception raised, but notification never sent
        return False
    
    print(f"[Notification] Sent to {user_id}: {message}")
    return True

def broadcast_announcement(msg: str):
    # Potential race condition if called in parallel (for demo purposes)
    time.sleep(0.1)
    return {"status": "dispatched", "recipients": "global"}
