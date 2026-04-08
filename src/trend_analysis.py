def analyze_market_trends(skill_gaps, trends_data):
    """
    Adjusts skill gap priorities based on market trends.
    """
    trending_map = {t["skill"].lower(): t for t in trends_data.get("trending_skills", [])}
    
    updated_gaps = {}
    for role, gaps in skill_gaps.items():
        processed_gaps = []
        for gap in gaps:
            skill_lower = gap["skill"].lower()
            if skill_lower in trending_map:
                trend = trending_map[skill_lower]
                # Boost gap score based on trend
                boost = trend.get("priority_boost", 0)
                gap["gap_score"] = round(gap["gap_score"] + boost, 2)
                gap["is_trending"] = True
                gap["trend_info"] = f"High market demand (Growth: {trend.get('growth', 0)*100}%)"
                # Re-evaluate priority
                if gap["gap_score"] >= 2:
                    gap["priority"] = "High"
            else:
                gap["is_trending"] = False
            
            processed_gaps.append(gap)
            
        # Re-sort after boost
        processed_gaps.sort(key=lambda x: x["gap_score"], reverse=True)
        updated_gaps[role] = processed_gaps
        
    return updated_gaps
