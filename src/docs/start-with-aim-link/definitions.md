

### Project
The final goal of each Task should correspond to a "Project". The project is associated with a series of work items that are broken down to achieve the goal—the personnel who execute the work items, the files, records, and statistical data in the working process.

### Task
All work items can be defined as a "task". Tasks are decomposed from the overall goal in a certain combination, conforming to the **WBS (Work Breakdown Structure)** decomposition principle and having **SMART** attributes. Each task corresponds to a single Task Owner. The completion of the task must be confirmed through a designated process if necessary.

![Task Status](/images/docs/definitions/4.png)
*Task Status Levels*

### Label
Labels are divided into three categories: "Project Label", "Public Task Label", and "Private Task Label". These can be added to projects and tasks respectively for quick filtering. The visible permissions can be edited in `System Settings` -> `Label settings`.

### Subtask
Any "Task" can be further broken down into "Subtasks". If there are uncompleted subtasks, marking the parent task as done will prompt the user to either urge the subtasks or mark them as complete.

### Collaborative Task
*   Two tasks with interdependencies are collaborative tasks. The **Predecessor** task is the pre-sequence task, and the **Successor** task is the post-sequence task.
*   The completion of the Predecessor task is the basic condition for the completion of the Successor task.
*   *Note:* The system does not strictly enforce this restriction to avoid usability issues for new users, but business logic suggests the Successor cannot start until the Predecessor is done.

### Gantt
Graphically presents the task sequence and duration of the project through an activity list and timescale. This gives managers a clear and intuitive view of the project plan to evaluate progress.

### Process Map
A visualization method for project tasks that helps collaborators efficiently sort out pre-sequence and post-sequence tasks and clarify the task path. It is generally used for task creation and process tracking of multi-task linear projects.

### WBS Map
A hierarchical view of project tasks that helps collaborators sort out task relationships, quickly create a Work Breakdown Structure (WBS), and manage tasks in batches. It is suitable for building project scope.

---



### Team Roles
In the permission configuration section of `System Settings`, you can configure team roles to quickly assign functional and data permissions to specific users. The system comes with a default "Administrator" role.

*   **Administrator**: Has the highest administrative privileges, including setting all feature & project permissions within the team.

![Team Roles](/images/docs/definitions/1.png)
*Team Roles Overview*

### Project Roles
*   **Project Manager**: The person responsible for the project. By default, the creator is the Project Manager.
*   **Project Assistants**: Assist the Project Manager in managing members (can be multiple people).
*   **Project Members**: All members involved in the project.
*   **Custom Role**: Any customized role created for the project.

![Project Roles](/images/docs/definitions/2.png)
*Project Roles Overview*

### Task Roles
*   **Creator**: The person who logs/creates the task.
*   **Executor**: The unique person responsible for executing the task. Only the Executor can mark the task as "Done".
*   **Reviewer**: Responsible for checking and confirming the task. Multiple people can be Reviewers.
*   **Observer**: People who follow the task to receive dynamic feed updates.
*   **Assigner**: The operator who assigned the current Executor. The Assigner receives notifications about task changes.

![Task Roles](/images/docs/definitions/3.png)
*Task Roles Overview*
