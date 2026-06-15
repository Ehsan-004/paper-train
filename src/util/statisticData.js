export function tasksStatistics(tasks) {
    const totalTasks = tasks.length;

    if (totalTasks === 0) {
        return {
            activeTasks: 0, completedTasks: 0, migratedTasks: 0,
            workTasks: 0, personalTasks: 0, healthTasks: 0, notes: 0,
            totalTasks: 0,
            peakStatus: "None", peakCategory: "None",
            efficiency: 0,
            percentages: { work: 0, personal: 0, health: 0 }
        };
    }

    const activeTasks = tasks.filter(task => task.status === "active").length;
    const completedTasks = tasks.filter(task => task.status === "completed").length;
    const migratedTasks = tasks.filter(task => task.status === "migrated").length;

    const workTasks = tasks.filter(task => task.category === "Work").length;
    const personalTasks = tasks.filter(task => task.category === "Personal").length;
    const healthTasks = tasks.filter(task => task.category === "Health").length;
    const notes = tasks.filter(task => task.category === "Note").length;

    const statusCounts = { active: activeTasks, completed: completedTasks, migrated: migratedTasks };
    const peakStatus = Object.keys(statusCounts).reduce((a, b) => statusCounts[a] >= statusCounts[b] ? a : b);

    const categoryCounts = { Work: workTasks, Personal: personalTasks, Health: healthTasks, Note: notes };
    const peakCategory = Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] >= categoryCounts[b] ? a : b);

    const mainCategoriesCount = workTasks + personalTasks + healthTasks;

    let workPercentage = 0;
    let personalPercentage = 0;
    let healthPercentage = 0;

    if (mainCategoriesCount > 0) {
        workPercentage = Math.floor((workTasks / mainCategoriesCount) * 100);
        personalPercentage = Math.floor((personalTasks / mainCategoriesCount) * 100);
        healthPercentage = 100 - (workPercentage + personalPercentage);
    }

    const actionableTasks = totalTasks - notes;
    const efficiency = actionableTasks > 0
        ? Math.round((completedTasks / actionableTasks) * 100)
        : 0;

    return {
        activeTasks, completedTasks, migratedTasks,
        workTasks, personalTasks, healthTasks, notes,
        totalTasks,
        peakStatus,
        peakCategory,
        efficiency,
        percentages: {
            work: workPercentage,
            personal: personalPercentage,
            health: healthPercentage
        }
    };
}