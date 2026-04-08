import os
import json
import argparse
from data_loader import load_all_data
from validator import validate_data
from skill_gap import calculate_skill_gaps
from trend_analysis import analyze_market_trends
from recommender import recommend_trainings, recommend_growth_opportunities
from career_path import suggest_career_path

def generate_report(employee_id, data_dir="data"):
    """Orchestrates the pipeline for a specific employee."""
    try:
        # Step 1: Load and Validate Data
        data = load_all_data(data_dir)
        validate_data(data)
        
        # Find employee
        employee = next((emp for emp in data["employees"] if emp["employee_id"] == employee_id), None)
        if not employee:
            return {"error": f"Employee {employee_id} not found."}
            
        # Step 2: Skill Gap Analysis
        raw_gaps = calculate_skill_gaps(employee, data["roles"])
        
        # Step 3: Market Trend Integration
        trending_gaps = analyze_market_trends(raw_gaps, data["trends"])
        
        # Step 4: Recommendation Engine
        training_recs = recommend_trainings(trending_gaps, data["courses"])
        growth_ops = recommend_growth_opportunities(employee, trending_gaps)
        
        # Step 5: Career Path Suggestions
        career_path = suggest_career_path(employee, data["roles"])
        
        # Step 6: Generate Structured Output
        output = {
            "employee_id": employee["employee_id"],
            "name": employee["name"],
            "current_role": employee["current_role"],
            "skill_gaps": trending_gaps,
            "recommended_training": training_recs,
            "career_path": career_path,
            "growth_opportunities": growth_ops
        }
        
        return output

    except Exception as e:
        return {"error": str(e)}

def print_human_readable(report):
    """Prints a formatted summary of the report."""
    if "error" in report:
        print(f"Error: {report['error']}")
        return

    print("\n" + "="*50)
    print(f"CAREER DEVELOPMENT REPORT: {report['name']} ({report['employee_id']})")
    print("="*50)
    print(f"Current Role: {report['current_role']}")
    
    print("\n--- SKILL GAP ANALYSIS ---")
    for role, gaps in report['skill_gaps'].items():
        print(f"\nTarget Role: {role}")
        if not gaps:
            print("  No significant gaps found! You are ready for this role.")
            continue
        for gap in gaps:
            trending_tag = "[TRENDING] " if gap.get("is_trending") else ""
            print(f"  - {trending_tag}{gap['skill']}: Level {gap['current_level']} -> {gap['required_level']} (Priority: {gap['priority']})")

    print("\n--- RECOMMENDED TRAINING ---")
    if not report['recommended_training']:
        print("  No specific courses recommended at this time.")
    for rec in report['recommended_training']:
        print(f"  - Course: {rec['course_title']} ({rec['provider']})")
        print(f"    Reason: {rec['reason']}")

    print("\n--- CAREER PATH SUGGESTIONS ---")
    for path in report['career_path']:
        print(f"  - Path: {path['from']} -> {path['to']}")
        print(f"    Key Milestones: {', '.join(path['milestones'])}")

    print("\n--- GROWTH OPPORTUNITIES ---")
    for op in report['growth_opportunities']:
        print(f"  - [{op['type']}] {op['description']} (Impact: {op['impact']})")
    
    # print("\n" + "="*50)
    # print("JSON OUTPUT:")
    # print(json.dumps(report, indent=2))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Career Development Platform CLI")
    parser.add_argument("--id", type=str, help="Employee ID to analyze (e.g. EMP001)", default="EMP001")
    parser.add_argument("--json", action="store_true", help="Output only raw JSON")
    
    args = parser.parse_args()
    
    # Setting data directory relative to the script location
    script_dir = os.path.dirname(os.path.abspath(__file__))
    data_dir = os.path.join(os.path.dirname(script_dir), "data")
    
    result = generate_report(args.id, data_dir)
    
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print_human_readable(result)
