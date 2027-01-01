
def analyze_career(skills):
    skills = [skill.strip().lower() for skill in skills.split(",") if skill.strip()]

    aliases = {
        "ml": "machine learning",
        "js": "javascript",
        "py": "python",
        "db": "sql"
    }

    skills = [aliases.get(skill, skill) for skill in skills]
    skills = list(set(skills))

    valid_skills = {
        "python", "machine learning", "sql", "statistics",
        "html", "css", "javascript", "react",
        "excel", "oop", "flask"
    }

    skills = [skill for skill in skills if skill in valid_skills]

    careers = {
        "Machine Learning Engineer": ["python", "machine learning", "sql", "statistics"],
        "Frontend Developer": ["html", "css", "javascript", "react"],
        "Data Analyst": ["python", "sql", "excel", "statistics"],
        "Python Developer": ["python", "oop", "sql", "flask"],
        "Full Stack Developer": ["html", "css", "javascript", "python", "sql"]
    }

    results = []

    for career, required in careers.items():
        matched = [skill for skill in required if skill in skills]
        missing = [skill for skill in required if skill not in skills]
        percentage = round(len(matched) / len(required) * 100)

        results.append({
            "career": career,
            "match": percentage,
            "matched": matched,
            "missing": missing,
            "roadmap": missing
        })

    results.sort(key=lambda x: x["match"], reverse=True)

    return results[:3]
