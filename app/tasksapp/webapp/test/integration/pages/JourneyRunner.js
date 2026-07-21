sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"tasktracker/tasksapp/test/integration/pages/TasksList.gen",
	"tasktracker/tasksapp/test/integration/pages/TasksObjectPage.gen"
], function (JourneyRunner, TasksListGenerated, TasksObjectPageGenerated) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('tasktracker/tasksapp') + '/test/flp.html#app-preview',
        pages: {
			onTheTasksListGenerated: TasksListGenerated,
			onTheTasksObjectPageGenerated: TasksObjectPageGenerated
        },
        async: true
    });

    return runner;
});

