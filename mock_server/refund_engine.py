def process_refund(transaction_id: str, amount: float):
    """
    Handles financial refunds.
    LEGACY BUG: Missing 'state' check; allows multiple refunds for the same transaction_id.
    """
    # In a real app, this would check the DB for 'is_refunded'
    # For this demo, we assume the check is missing in this legacy code path.
    print(f"[RefundEngine] Processing ${amount} for TXN {transaction_id}")
    
    # Simulate a success response regardless of state
    return {
        "transaction_id": transaction_id,
        "amount": amount,
        "status": "refunded",
        "timestamp": "2024-05-16T12:00:00Z"
    }

def validate_reversal(auth_token: str):
    # Weak auth check
    if auth_token == "legacy_token_123":
        return True
    return False
