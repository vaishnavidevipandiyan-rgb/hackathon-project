def suggest_career_path(employee, roles_data):
    """
    Suggests logical role transitions based on a predefined career graph logic.
    In a real system, this might use a graph database or complex heuristics.
    """
    current_role = employee.get("current_role")
    goals = employee.get("career_goals", [])
    
    path = []
    
    # Simple logic: If current role is 'Junior', next should be 'Senior' or 'Mid-level'
    # If objective is 'Architect', path might include 'Senior Developer' first.
    
    for goal in goals:
        if goal == current_role:
            continue
            
        # Example of intermediate steps logic
        if "Architect" in goal and "Senior" not in current_role:
            path.append({
                "from": current_role,
                "to": goal,
                "milestones": ["Attain Senior status", "Master Cloud Design Patterns"]
            })
        else:
            path.append({
                "from": current_role,
                "to": goal,
                "milestones": ["Bridge skill gaps", "Lead a small project team"]
            })
            
    return path
