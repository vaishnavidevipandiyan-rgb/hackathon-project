def calculate_skill_gaps(employee, roles_data):
    """
    Computes skill gaps between the employee and their target roles.
    Skill Gap Score = (Required Level - Current Level) * Importance
    """
    all_gaps = {}
    
    current_skills = {k.lower(): v for k, v in employee.get("skills", {}).items()}
    career_goals = employee.get("career_goals", [])
    
    for target_role in career_goals:
        if target_role not in roles_data:
            continue
            
        role_reqs = roles_data[target_role]
        required_skills = role_reqs.get("required_skills", {})
        importance = role_reqs.get("importance", {})
        
        gaps = []
        for skill, req_level in required_skills.items():
            skill_lower = skill.lower()
            current_level = current_skills.get(skill_lower, 0)
            
            if current_level < req_level:
                gap_value = req_level - current_level
                imp = importance.get(skill, 1.0)
                score = gap_value * imp
                
                gaps.append({
                    "skill": skill,
                    "gap_score": round(score, 2),
                    "required_level": req_level,
                    "current_level": current_level,
                    "priority": "High" if score >= 2 else "Medium" if score >= 1 else "Low"
                })
        
        # Sort gaps by score descending
        gaps.sort(key=lambda x: x["gap_score"], reverse=True)
        all_gaps[target_role] = gaps
        
    return all_gaps
