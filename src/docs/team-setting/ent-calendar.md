# Enterprise Calendar

The **Enterprise Calendar** defines the working hours, rest days, and holidays for the entire organization.
*   **Impact**: Modifying this automatically adjusts the schedule of all tasks system-wide.
*   **Permission**: Team Administrators only.

## Configuration
**Path**: Settings -> Function Configuration -> Enterprise Calendar.

### 1. Workdays & Holidays
*   Set standard workdays (e.g., Mon-Fri).
*   **Holidays**: Define statutory holidays. *Note: Holidays take precedence over workdays.*

### 2. Working Hours
*   Define daily blocks (e.g., Morning: 9:00-12:00, Afternoon: 13:00-18:00).
*   Tasks scheduled will automatically calculate duration based on these valid working hours.

### 3. Schedule Adjustments
When the calendar changes, you can choose how tasks react:
*   **Fixed Dates**: Start/End dates stay the same; Duration (work hours) is recalculated.
*   **Fixed Duration**: Work hours stay the same; End date is shifted (extended/shortened).

### 4. Exception Dates
*   Force specific dates to be Work Days or Rest Days, overriding standard rules.
*   Marked with a fold icon in the calendar view.
