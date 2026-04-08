// CareerPulse Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    let currentEmployeeId = 'EMP001';
    let currentTargetRole = '';

    const init = () => {
        renderUserSelector();
        updateDashboard();
    };

    const renderUserSelector = () => {
        const container = document.getElementById('userSelector');
        container.innerHTML = '';
        PLATFORM_DATA.employees.forEach(emp => {
            const btn = document.createElement('button');
            btn.className = `selector-btn ${emp.employee_id === currentEmployeeId ? 'active' : ''}`;
            btn.textContent = emp.name;
            btn.onclick = () => {
                currentEmployeeId = emp.employee_id;
                currentTargetRole = ''; // Reset target role
                renderUserSelector();
                updateDashboard();
            };
            container.appendChild(btn);
        });
    };

    const updateDashboard = () => {
        const employee = PLATFORM_DATA.employees.find(e => e.employee_id === currentEmployeeId);
        if (!employee) return;

        if (!currentTargetRole) {
            currentTargetRole = employee.career_goals[0];
        }

        renderProfile(employee);
        renderTargetRoleTabs(employee);
        renderSkillGaps(employee, currentTargetRole);
        renderTraining(employee, currentTargetRole);
        renderGrowthOps(employee);
        renderCareerPath(employee);
    };

    const renderProfile = (employee) => {
        const container = document.getElementById('profileCard');
        container.innerHTML = `
            <div class="profile-name">${employee.name}</div>
            <div class="profile-role">${employee.current_role}</div>
            <div class="stats-grid">
                <div class="stat-box">
                    <div class="stat-value">${employee.performance_rating}</div>
                    <div class="stat-label">Rating</div>
                </div>
                <div class="stat-box">
                    <div class="stat-value">${employee.experience_years}y</div>
                    <div class="stat-label">Experience</div>
                </div>
            </div>
            <div style="margin-top: 10px;">
                <p style="font-size: 0.8rem; color: var(--text-muted)">Completed Trainings: ${employee.completed_trainings.length}</p>
            </div>
        `;
    };

    const renderTargetRoleTabs = (employee) => {
        const container = document.getElementById('targetRoleSelector');
        container.innerHTML = '';
        employee.career_goals.forEach(role => {
            const btn = document.createElement('button');
            btn.className = `selector-btn ${role === currentTargetRole ? 'active' : ''}`;
            btn.style.fontSize = '0.8rem';
            btn.textContent = role;
            btn.onclick = () => {
                currentTargetRole = role;
                renderTargetRoleTabs(employee);
                renderSkillGaps(employee, role);
                renderTraining(employee, role);
            };
            container.appendChild(btn);
        });
    };

    const renderSkillGaps = (employee, targetRole) => {
        const container = document.getElementById('gapContainer');
        container.innerHTML = '';
        
        const roleData = PLATFORM_DATA.roles[targetRole];
        if (!roleData) return;

        const currentSkills = {};
        Object.keys(employee.skills).forEach(k => currentSkills[k.toLowerCase()] = employee.skills[k]);

        // Process gaps
        const gaps = [];
        for (const [skill, reqLevel] of Object.entries(roleData.required_skills)) {
            const currentLevel = currentSkills[skill.toLowerCase()] || 0;
            if (currentLevel < reqLevel) {
                const importance = roleData.importance[skill] || 1.0;
                
                // Check market trend
                const trend = PLATFORM_DATA.trends.trending_skills.find(t => t.skill.toLowerCase() === skill.toLowerCase());
                const boost = trend ? trend.priority_boost : 0;
                const score = (reqLevel - currentLevel) * importance + boost;

                gaps.push({ skill, currentLevel, reqLevel, score, isTrending: !!trend });
            }
        }

        gaps.sort((a, b) => b.score - a.score);

        if (gaps.length === 0) {
            container.innerHTML = '<p style="color: var(--accent)">✓ All requirements met for this role.</p>';
            return;
        }

        gaps.forEach(gap => {
            const priority = gap.score >= 2 ? 'High' : gap.score >= 1 ? 'Medium' : 'Low';
            const progress = (gap.currentLevel / gap.reqLevel) * 100;
            
            const item = document.createElement('div');
            item.className = 'gap-item';
            item.innerHTML = `
                <div class="gap-header">
                    <span class="skill-tag">${gap.skill} ${gap.isTrending ? '🔥' : ''}</span>
                    <span class="priority-tag priority-${priority.toLowerCase()}">${priority}</span>
                </div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${progress}%"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-top: 4px; color: var(--text-muted)">
                    <span>Current: L${gap.currentLevel}</span>
                    <span>Target: L${gap.reqLevel}</span>
                </div>
            `;
            container.appendChild(item);
        });
    };

    const renderTraining = (employee, targetRole) => {
        const container = document.getElementById('trainingContainer');
        container.innerHTML = '';

        const roleData = PLATFORM_DATA.roles[targetRole];
        if (!roleData) return;

        const currentSkills = {};
        Object.keys(employee.skills).forEach(k => currentSkills[k.toLowerCase()] = employee.skills[k]);

        const matchingCourses = [];
        PLATFORM_DATA.courses.forEach(course => {
            const coversGap = course.skills_covered.some(s => {
                const reqLevel = roleData.required_skills[s];
                const currentLevel = currentSkills[s.toLowerCase()] || 0;
                return reqLevel && currentLevel < reqLevel;
            });

            if (coversGap) matchingCourses.push(course);
        });

        matchingCourses.slice(0, 3).forEach(course => {
            const div = document.createElement('div');
            div.className = 'rec-card';
            div.innerHTML = `
                <div class="rec-title">${course.title}</div>
                <p style="font-size: 0.75rem; font-weight: 600; color: var(--primary)">${course.provider} • ${course.level}</p>
                <div class="rec-reason">Boosts: ${course.skills_covered.join(', ')}</div>
            `;
            container.appendChild(div);
        });
    };

    const renderGrowthOps = (employee) => {
        const container = document.getElementById('growthOps');
        container.innerHTML = `
            <div class="rec-card" style="border-left-color: var(--accent)">
                <div class="rec-title">Cross-Team Mentorship</div>
                <div class="rec-reason">Connect with senior leaders in ${employee.career_goals[0]}</div>
            </div>
            <div class="rec-card" style="border-left-color: var(--secondary)">
                <div class="rec-title">Lunch & Learn Presenter</div>
                <div class="rec-reason">Showcase your work on recent projects.</div>
            </div>
        `;
    };

    const renderCareerPath = (employee) => {
        const container = document.getElementById('pathContainer');
        container.innerHTML = `
            <div style="position: relative; padding-left: 20px; border-left: 2px dashed var(--border)">
                <div style="margin-bottom: 20px;">
                    <div style="width: 12px; height: 12px; background: var(--accent); border-radius: 50%; position: absolute; left: -7px; top: 5px;"></div>
                    <div class="rec-title">Current Role</div>
                    <p style="font-size: 0.85rem;">${employee.current_role}</p>
                </div>
                <div style="margin-bottom: 20px;">
                    <div style="width: 12px; height: 12px; background: var(--border); border-radius: 50%; position: absolute; left: -7px; top: 65px;"></div>
                    <div class="rec-title">Intermediate Step</div>
                    <p style="font-size: 0.85rem;">Professional Certification & 1 Stretch Project</p>
                </div>
                <div>
                    <div style="width: 12px; height: 12px; background: var(--secondary); border-radius: 50%; position: absolute; left: -7px; top: 125px;"></div>
                    <div class="rec-title">Target Goal</div>
                    <p style="font-size: 0.85rem; color: var(--secondary); font-weight: bold;">${currentTargetRole}</p>
                </div>
            </div>
        `;
    };

    init();
});
