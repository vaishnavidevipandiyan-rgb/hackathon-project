def recommend_trainings(skill_gaps, courses_data):
    """Matches missing skills with courses and ranks by relevance."""
    recommendations = []
    seen_courses = set()
    
    # Flatten all gaps from different target roles
    all_gaps = []
    for role_gaps in skill_gaps.values():
        all_gaps.extend(role_gaps)
    
    # Sort gaps by score to prioritize recommendations
    all_gaps.sort(key=lambda x: x["gap_score"], reverse=True)
    
    for gap in all_gaps:
        skill = gap["skill"].lower()
        
        # Find courses that cover this skill
        matching_courses = []
        for course in courses_data:
            if any(skill == s.lower() for s in course.get("skills_covered", [])):
                if course["id"] not in seen_courses:
                    matching_courses.append(course)
        
        # Sort matching courses by relevance (if available)
        matching_courses.sort(key=lambda x: x.get("relevance", 0), reverse=True)
        
        for course in matching_courses:
            recommendations.append({
                "skill": gap["skill"],
                "course_title": course["title"],
                "provider": course["provider"],
                "reason": f"Addresses {gap['priority']} priority gap in {gap['skill']}. {gap.get('trend_info', '')}"
            })
            seen_courses.add(course["id"])
            
    return recommendations

def recommend_growth_opportunities(employee, skill_gaps):
    """Suggests internal projects, mentorship, or stretch roles."""
    opportunities = []
    
    # Logic for mentorship
    high_priority_gaps = []
    for role_gaps in skill_gaps.values():
        high_priority_gaps.extend([g["skill"] for g in role_gaps if g["priority"] == "High"])
    
    if high_priority_gaps:
        opportunities.append({
            "type": "Mentorship",
            "description": f"Connect with a mentor skilled in {', '.join(list(set(high_priority_gaps))[:2])} to accelerate growth.",
            "impact": "High"
        })
        
    # Logic for stretch roles based on goals
    for role in employee.get("career_goals", []):
        opportunities.append({
            "type": "Stretch Role",
            "description": f"Seek a shadow opportunity or small project related to {role} responsibility.",
            "impact": "Medium"
        })
        
    return opportunities
