def validate_employee(employee):
    """Validates employee data structure."""
    required_fields = ["employee_id", "current_role", "skills", "career_goals"]
    for field in required_fields:
        if field not in employee:
            return False, f"Missing required field: {field}"
    
    if not isinstance(employee["skills"], dict):
        return False, "Skills must be a dictionary"
        
    return True, "Valid"

def validate_data(data):
    """Validates the entire dataset structure."""
    if not data["employees"]:
        raise ValueError("No employee data found")
    
    for emp in data["employees"]:
        is_valid, msg = validate_employee(emp)
        if not is_valid:
            raise ValueError(f"Invalid employee data for {emp.get('employee_id', 'Unknown')}: {msg}")
            
    if not data["roles"]:
        raise ValueError("No role mapping data found")
        
    return True

def normalize_skill_name(skill_name):
    """Normalizes skill names to lowercase and strips whitespace."""
    return skill_name.strip().lower()
