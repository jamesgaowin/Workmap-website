# Project Setup

Project settings are managed by Project Owners, Administrators, and users with specific project management permissions.
**Access Route**: Project Menu -> **Project Settings** (upper right corner).

## Feature Configurations

### Project Information
Modify basic details: Name, Introduction, and Cover Image.
*   **Cover Images**: Upload custom covers (max 2MB, 200x100px) which become available for the entire team.

### Project Labels
Categorize projects for easy filtering.
*   **Action**: Project Settings -> Project Information -> Add Labels.

### Project Types
Define standard or custom project types.
*   *Note*: Standard types cannot be edited. Custom types allow for custom fields.

### Project Roles
Define who does what.
*   **Project Owner**: Ultimate responsibility. Default is the creator.
*   **Project Admins**: Assist the owner.
*   **Members**: General participants.
*   **Custom Roles**: Create roles with specific permission sets.

### Task Roles & Permissions
Granular control over what users can do (e.g., Edit, Delete, Move, Download).
*   **Approval Management**: Set approval flows for creating, modifying, or deleting tasks/projects.

### Task Settings
*   **Dependency Rules**:
    *   Allow/Disallow marking task as done if Predecessor is incomplete.
    *   Hide Successor task from To-Do list if Predecessor is incomplete.
*   **Auto-Postponement**: If a predecessor is delayed, automatically shift successor dates in the Gantt chart.

### Task Notification
Set reminders for task start, deadline, etc., to be sent as system notifications.

## Advanced Actions

### Duplicate Project
Duplicate a project structure.
*   **Options**: Retain/Clear members, Keep/Extend timeline, Copy fields.
*   *Note*: Logs, discussions, and automation rules are NOT copied.

### Archive Project
Suspend a project without deleting it.
*   **Effect**: No notifications trigger. Excluded from statistics by default.

### Delete Project
*   **Retention**: Kept in Recycle Bin for 30 days before permanent deletion.
*   **Permission**: Restricted to Owners/Admins.

### Export Project
Export project data to Excel.
*   **Fields**: Select specific fields to export.
*   **Volume**: Large projects (>500 items) are split into multiple files.
