// SCHEDULE CHANGE INFORMATION:
// Until 19/12/2025: Classes Mon-Fri (5 days/week) - LAST CLASS DAY: 19/12
// 20/12/2025 to 04/01/2026: HOLIDAY BREAK (no classes)
// From 05/01/2026: Classes Mon-Thu (4 days/week)

// Irish Public Holidays (2024-2026)
const irishHolidays = [
    // 2024
    '2024-01-01', '2024-03-17', '2024-03-18', '2024-04-01', 
    '2024-05-06', '2024-06-03', '2024-08-05', '2024-10-28', 
    '2024-12-25', '2024-12-26',
    // 2025
    '2025-01-01', '2025-03-17', '2025-04-21', '2025-05-05', 
    '2025-06-02', '2025-08-04', '2025-10-27', '2025-12-25', 
    '2025-12-26',
    // 2026
    '2026-01-01', '2026-03-17', '2026-04-06', '2026-05-04', 
    '2026-06-01', '2026-08-03', '2026-10-26', '2026-12-25', 
    '2026-12-26'
];

// Check if a date is a weekend
// BEFORE 05/01/2026: Weekend = Sat, Sun (classes Mon-Fri)
// FROM 05/01/2026: Weekend = Fri, Sat, Sun (classes Mon-Thu)
function isWeekend(date) {
    const scheduleChangeDate = new Date('2026-01-05');
    const day = date.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    
    if (date < scheduleChangeDate) {
        // BEFORE 05/01/2026: Only Saturday and Sunday are weekend
        return day === 0 || day === 6; // Sunday or Saturday
    } else {
        // FROM 05/01/2026: Friday, Saturday, and Sunday are weekend
        return day === 0 || day === 5 || day === 6; // Friday, Saturday, Sunday
    }
}

// Check if a date is an Irish holiday
function isHoliday(date) {
    const dateStr = date.toISOString().split('T')[0]; // Convert to 'YYYY-MM-DD'
    return irishHolidays.includes(dateStr);
}

// Check if a date is a class day (Mon-Thu or Mon-Fri depending on date, not a holiday)
function isClassDay(date) {
    // Holiday break: 20/12/2025 to 04/01/2026 (inclusive)
    const holidayStart = new Date('2025-12-20');
    const holidayEnd = new Date('2026-01-04');
    
    // Check if date is during holiday break
    if (date >= holidayStart && date <= holidayEnd) {
        return false; // No classes during holiday break
    }
    
    return !isWeekend(date) && !isHoliday(date);
}

// Add a specific number of class days to a start date
function addClassDays(startDate, numClassDays) {
    let currentDate = new Date(startDate);
    let classDaysAdded = 0;

    while (classDaysAdded < numClassDays) {
        currentDate.setDate(currentDate.getDate() + 1); // Move to next day
        if (isClassDay(currentDate)) {
            classDaysAdded++; // Count it!
        }
    }

    return currentDate;
}

// Format date for display (DD/MM/YYYY)
function formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// MAIN CALCULATION FUNCTION
function calculateAll() {
    // Get inputs
    const studentName = document.getElementById('studentName').value.trim();
    const daysCompletedInput = document.getElementById('daysCompleted').value;
    const totalClassesInput = document.getElementById('totalClasses').value;
    const presentInput = document.getElementById('present').value;
    const absentInput = document.getElementById('absent').value;
    
    if (!studentName) {
        alert('Please enter the student name!');
        return;
    }
    
    if (!daysCompletedInput || daysCompletedInput < 0) {
        alert('Please enter the Total of Days (TD)!');
        return;
    }
    
    if (!totalClassesInput || totalClassesInput < 0) {
        alert('Please enter the Total of Classes (TC)!');
        return;
    }
    
    if (!presentInput || presentInput < 0) {
        alert('Please enter the Present (P) value!');
        return;
    }
    
    if (!absentInput || absentInput < 0) {
        alert('Please enter the Absent (A) value!');
        return;
    }

    const daysCompleted = parseInt(daysCompletedInput);
    const totalClassesAttended = parseInt(totalClassesInput);
    const present = parseInt(presentInput);
    const absent = parseInt(absentInput);
    
    // Fixed values
    const TOTAL_COURSE_DAYS = 125;
    const TOTAL_COURSE_CLASSES = 250;
    
    // Calculate Section 1: Days Remaining
    calculateSection1(studentName, daysCompleted, TOTAL_COURSE_DAYS);
    
    // Calculate Section 2: Attendance (using real attendance data)
    calculateSection2(studentName, daysCompleted, totalClassesAttended, present, absent, TOTAL_COURSE_CLASSES);
    
    // Calculate Section 3: Hours-Based with Different Durations
    calculateSection3(studentName, daysCompleted);
    
    // Show all sections
    document.getElementById('section1').classList.remove('hidden');
    document.getElementById('section2').classList.remove('hidden');
    document.getElementById('section3').classList.remove('hidden');
}

// SECTION 1: DAYS REMAINING CALCULATOR
function calculateSection1(studentName, daysCompleted, totalDays) {
    // Simple calculation: 125 - days completed
    const daysLeft = totalDays - daysCompleted;
    
    // Calculate weeks remaining
    const weeksLeft = Math.ceil(daysLeft / 5);
    
    // Calculate week decimal
    const weekDecimal = (daysLeft / 5).toFixed(2);
    
    // Calculate progress percentage
    const progressPercentage = ((daysCompleted / totalDays) * 100).toFixed(1);
    
    // Calculate finish date (from today)
    const today = new Date();
    const finishDate = addClassDays(today, daysLeft);
    
    // Update UI
    document.getElementById('studentName1Display').innerHTML = `<h3>${studentName}'s Progress</h3>`;
    document.getElementById('s1DaysCompleted').textContent = daysCompleted;
    document.getElementById('s1DaysLeft').textContent = daysLeft;
    document.getElementById('s1WeeksLeft').textContent = weeksLeft;
    document.getElementById('s1RoundValue').textContent = weekDecimal;
    document.getElementById('s1FinishDate').textContent = formatDate(finishDate);
    
    // Update progress bar
    const progressBar = document.getElementById('s1ProgressBar');
    progressBar.style.width = progressPercentage + '%';
    progressBar.textContent = progressPercentage + '%';
    
    // Console log
    console.log('=== SECTION 1: DAYS REMAINING ===');
    console.log(`Student: ${studentName}`);
    console.log(`Days completed: ${daysCompleted}`);
    console.log(`Days left: ${daysLeft}`);
    console.log(`Weeks left: ${weeksLeft}`);
    console.log(`Finish date: ${formatDate(finishDate)}`);
}

// SECTION 2: ATTENDANCE CALCULATOR
function calculateSection2(studentName, totalDays, totalClasses, present, absent, totalCourseClasses) {
    // Calculate days left
    const daysLeft = 125 - totalDays;
    
    // Calculate classes left
    const classesLeft = daysLeft * 2;
    
    // Current attendance rate
    const currentAttendanceRate = ((present / totalClasses) * 100).toFixed(2);
    
    // Calculate 85% requirement for the full course
    const classesNeededFor85 = Math.ceil(totalCourseClasses * 0.85);
    const maxAbsencesAllowed = totalCourseClasses - classesNeededFor85;
    
    // OPTIMISTIC SCENARIO: 100% attendance from now on (like ICOT Calculator)
    const projectedPresent = present + classesLeft;
    const projectedTotal = totalClasses + classesLeft;
    const optimisticPercentage = ((projectedPresent / projectedTotal) * 100).toFixed(2);
    
    // REALISTIC SCENARIO: How many absences can they still have
    const absencesAlreadyTaken = absent;
    const absencesRemaining = maxAbsencesAllowed - absencesAlreadyTaken;
    
    // Calculate if they're on track
    const isOnTrack = absencesRemaining >= 0;
    
    // Update UI
    document.getElementById('studentName2Display').innerHTML = `<h3>${studentName}'s Attendance Report</h3>`;
    
    // Update current attendance
    document.getElementById('s2CurrentAttendance').textContent = currentAttendanceRate + '%';
    document.getElementById('s2CurrentFormula').textContent = `${present} ÷ ${totalClasses}`;
    
    // Update basic stats
    document.getElementById('s2ClassesAttended').textContent = present;
    document.getElementById('s2ClassesRemaining').textContent = classesLeft;
    
    // Optimistic scenario
    document.getElementById('s2OptimisticPercent').textContent = optimisticPercentage + '%';
    
    // Realistic scenario
    document.getElementById('s2MaxAbsences').textContent = maxAbsencesAllowed + ' classes';
    document.getElementById('s2AbsencesTaken').textContent = absencesAlreadyTaken + ' classes';
    document.getElementById('s2AbsencesRemaining').textContent = absencesRemaining + ' classes';
    
    // Color code based on status
    const absencesRemainingElement = document.getElementById('s2AbsencesRemaining');
    if (absencesRemaining < 0) {
        absencesRemainingElement.style.color = '#d32f2f'; // Red
        document.getElementById('s2MinToPass').textContent = `⚠️ BELOW 85%`;
    } else if (absencesRemaining <= 5) {
        absencesRemainingElement.style.color = '#f57c00'; // Orange warning
        document.getElementById('s2MinToPass').textContent = `${classesNeededFor85} classes`;
    } else {
        absencesRemainingElement.style.color = '#d0006f'; // Magenta (good)
        document.getElementById('s2MinToPass').textContent = `${classesNeededFor85} classes`;
    }
    
    // Console log
    console.log('=== SECTION 2: ATTENDANCE ===');
    console.log(`Student: ${studentName}`);
    console.log(`Total days so far: ${totalDays}`);
    console.log(`Total classes so far: ${totalClasses}`);
    console.log(`Present: ${present}`);
    console.log(`Absent: ${absent}`);
    console.log(`Current attendance: ${currentAttendanceRate}%`);
    console.log(`Days left: ${daysLeft}`);
    console.log(`Classes left: ${classesLeft}`);
    console.log(`Optimistic projected: ${optimisticPercentage}%`);
    console.log(`Max absences allowed (full course): ${maxAbsencesAllowed}`);
    console.log(`Absences taken: ${absencesAlreadyTaken}`);
    console.log(`Absences remaining: ${absencesRemaining}`);
    console.log(`On track for 85%: ${isOnTrack ? 'YES ✓' : 'NO ✗'}`);
}

// SECTION 3: HOURS-BASED CALCULATOR WITH DIFFERENT DURATIONS
function calculateSection3(studentName, daysCompletedBy1912) {
    // Constants
    const TOTAL_HOURS = 375;
    const HOURS_PER_DAY_BEFORE = 3;      // Until 19/12/2025
    const HOURS_PER_DAY_AFTER = 3.75;    // From 05/01/2026
    
    // Step 1: Calculate hours done by 19/12/2025
    const hoursDone = daysCompletedBy1912 * HOURS_PER_DAY_BEFORE;
    
    // Step 2: Calculate hours remaining
    const hoursRemaining = TOTAL_HOURS - hoursDone;
    
    // Step 3: Calculate days needed after 05/01/2026 (at 3.75h per day)
    const daysNeededAfter = Math.ceil(hoursRemaining / HOURS_PER_DAY_AFTER);
    
    // Step 4: Total course days
    const totalCourseDays = daysCompletedBy1912 + daysNeededAfter;
    
    // Calculate total classes
    const totalClasses = totalCourseDays * 2;
    
    // Calculate progress percentage
    const progressPercentage = ((daysCompletedBy1912 / totalCourseDays) * 100).toFixed(1);
    
    // Calculate finish date from 05/01/2026
    const startDateAfterHoliday = new Date('2026-01-05');
    const finishDate = addClassDays(startDateAfterHoliday, daysNeededAfter);
    
    // Update UI
    document.getElementById('studentName3Display').innerHTML = `<h3>${studentName}'s Hours-Based Progress</h3>`;
    
    // Formula breakdown
    document.getElementById('s3HoursDone').textContent = hoursDone + 'h';
    document.getElementById('s3HoursDoneFormula').textContent = `${daysCompletedBy1912} days × ${HOURS_PER_DAY_BEFORE}h = ${hoursDone}h`;
    
    document.getElementById('s3HoursRemaining').textContent = hoursRemaining + 'h';
    document.getElementById('s3HoursRemainingFormula').textContent = `${TOTAL_HOURS}h - ${hoursDone}h = ${hoursRemaining}h`;
    
    document.getElementById('s3DaysNeeded').textContent = daysNeededAfter + ' days';
    document.getElementById('s3DaysNeededFormula').textContent = `${hoursRemaining}h ÷ ${HOURS_PER_DAY_AFTER}h = ${daysNeededAfter} days`;
    
    document.getElementById('s3TotalDays').textContent = totalCourseDays + ' days';
    document.getElementById('s3TotalDaysFormula').textContent = `${daysCompletedBy1912} + ${daysNeededAfter} = ${totalCourseDays} days`;
    
    // Stats
    document.getElementById('s3DaysBy1912').textContent = daysCompletedBy1912;
    document.getElementById('s3DaysAfter0501').textContent = daysNeededAfter;
    document.getElementById('s3TotalCourseDays').textContent = totalCourseDays;
    document.getElementById('s3TotalClasses').textContent = totalClasses;
    
    // Progress bar
    const progressBar = document.getElementById('s3ProgressBar');
    progressBar.style.width = progressPercentage + '%';
    progressBar.textContent = progressPercentage + '%';
    
    // Finish date
    document.getElementById('s3FinishDate').textContent = formatDate(finishDate);
    
    // Console log
    console.log('=== SECTION 3: HOURS-BASED CALCULATION ===');
    console.log(`Student: ${studentName}`);
    console.log(`Days by 19/12/2025: ${daysCompletedBy1912}`);
    console.log(`Hours done: ${hoursDone}h (${daysCompletedBy1912} × ${HOURS_PER_DAY_BEFORE}h)`);
    console.log(`Hours remaining: ${hoursRemaining}h`);
    console.log(`Days needed from 05/01: ${daysNeededAfter} (${hoursRemaining}h ÷ ${HOURS_PER_DAY_AFTER}h)`);
    console.log(`Total course days: ${totalCourseDays}`);
    console.log(`Total classes: ${totalClasses}`);
    console.log(`Finish date: ${formatDate(finishDate)}`);
}

// Toggle Section 3 visibility
function toggleSection3() {
    const content = document.getElementById('section3Content');
    const icon = document.getElementById('toggleIcon');
    
    if (content.style.display === 'none') {
        content.style.display = 'block';
        icon.textContent = '▲';
    } else {
        content.style.display = 'none';
        icon.textContent = '▼';
    }
}