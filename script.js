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

// Check if a date is a weekend based on shift
// AM: Weekend = Sat, Sun (classes Mon-Fri)
// PM: Weekend = Fri, Sat, Sun (classes Mon-Thu)
function isWeekend(date, shift = 'AM') {
    const day = date.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    
    if (shift === 'AM') {
        // AM: Only Saturday and Sunday are weekend
        return day === 0 || day === 6; // Sunday or Saturday
    } else {
        // PM: Friday, Saturday, and Sunday are weekend
        return day === 0 || day === 5 || day === 6; // Friday, Saturday, Sunday
    }
}

// Check if a date is an Irish holiday
function isHoliday(date) {
    const dateStr = date.toISOString().split('T')[0]; // Convert to 'YYYY-MM-DD'
    return irishHolidays.includes(dateStr);
}

// Check if a date is a class day
function isClassDay(date, shift = 'AM') {
    // Holiday break: 20/12/2025 to 04/01/2026 (inclusive)
    const holidayStart = new Date('2025-12-20');
    const holidayEnd = new Date('2026-01-04');
    
    // Check if date is during holiday break
    if (date >= holidayStart && date <= holidayEnd) {
        return false; // No classes during holiday break
    }
    
    return !isWeekend(date, shift) && !isHoliday(date);
}

// Add a specific number of class days to a start date
function addClassDays(startDate, numClassDays, shift = 'AM') {
    let currentDate = new Date(startDate);
    let classDaysAdded = 0;

    while (classDaysAdded < numClassDays) {
        currentDate.setDate(currentDate.getDate() + 1); // Move to next day
        if (isClassDay(currentDate, shift)) {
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

// Helper function to calculate finish date based on hours (Section 3 logic)
// Returns the finish date for PM students who started before the change
function calculateSection3ForFinishDate(daysCompleted, shift, startDate) {
    const TOTAL_HOURS = 375;
    const HOURS_PER_DAY_BEFORE = 3;
    const HOURS_PER_DAY_AFTER = 3.75;
    
    // Calculate based on PM shift with change
    const hoursDone = daysCompleted * HOURS_PER_DAY_BEFORE;
    const hoursRemaining = TOTAL_HOURS - hoursDone;
    const daysNeededAfter = Math.ceil(hoursRemaining / HOURS_PER_DAY_AFTER);
    
    // Calculate finish date from today
    const today = new Date();
    const finishDate = addClassDays(today, daysNeededAfter, shift);
    
    return finishDate;
}

// MAIN CALCULATION FUNCTION
function calculateAll() {
    // Get inputs
    const studentName = document.getElementById('studentName').value.trim();
    const courseStartDate = document.getElementById('courseStartDate').value;
    const shift = document.getElementById('shift').value;
    const totalClassesInput = document.getElementById('totalClasses').value;
    const presentInput = document.getElementById('present').value;
    const absentInput = document.getElementById('absent').value;
    
    if (!studentName) {
        alert('Please enter the student name!');
        return;
    }
    
    if (!courseStartDate) {
        alert('Please enter the Course Start Date!');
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

    const totalClassesAttended = parseInt(totalClassesInput);
    const present = parseInt(presentInput);
    const absent = parseInt(absentInput);
    
    // Calculate days from classes: TC / 2 = days
    const daysCompleted = Math.floor(totalClassesAttended / 2);
    
    // Parse course start date
    const startDate = new Date(courseStartDate);
    
    // Determine if student started before or after schedule change (05/01/2026)
    const scheduleChangeDate = new Date('2026-01-05');
    const startedBeforeChange = startDate < scheduleChangeDate;
    
    // Determine schedule details based on shift and start date
    let scheduleText, hoursText;
    if (shift === 'AM') {
        scheduleText = 'Mon-Fri';
        hoursText = '3h/day';
    } else { // PM
        if (startedBeforeChange) {
            scheduleText = 'Mon-Fri → Mon-Thu';
            hoursText = '3h → 3.75h/day';
        } else {
            scheduleText = 'Mon-Thu';
            hoursText = '3.75h/day';
        }
    }
    
    // Update student info header
    document.getElementById('studentInfoName').textContent = studentName;
    document.getElementById('infoStartDate').textContent = formatDate(startDate);
    document.getElementById('infoShift').textContent = shift;
    document.getElementById('infoSchedule').textContent = scheduleText;
    document.getElementById('infoHours').textContent = hoursText;
    document.getElementById('studentInfoHeader').classList.remove('hidden');
    
    // Fixed values
    const TOTAL_COURSE_DAYS = 125;
    const TOTAL_COURSE_CLASSES = 250;
    const TOTAL_HOURS = 375;
    
// Calculate finish date based on hours (more accurate)
    let section1FinishDate = null;
    
    // Determine hours per day and calculate finish date based on shift and start date
    if (shift === 'AM') {
        // AM: Always 3h/day, 5 days per week (Mon-Fri)
        const hoursPerDay = 3;
        const hoursDone = daysCompleted * hoursPerDay;
        const hoursRemaining = TOTAL_HOURS - hoursDone;
        const daysNeeded = Math.ceil(hoursRemaining / hoursPerDay);
        
        const today = new Date();
        section1FinishDate = addClassDays(today, daysNeeded, 'AM');
    } else { // PM
        if (startedBeforeChange) {
            // PM started before change: Complex calculation
            // Until 19/12: 3h/day, 5 days per week (Mon-Fri)
            // After 05/01: 3.75h/day, 4 days per week (Mon-Thu)
            const HOURS_PER_DAY_BEFORE = 3;
            const HOURS_PER_DAY_AFTER = 3.75;
            
            const hoursDone = daysCompleted * HOURS_PER_DAY_BEFORE;
            const hoursRemaining = TOTAL_HOURS - hoursDone;
            const daysNeeded = Math.ceil(hoursRemaining / HOURS_PER_DAY_AFTER);
            
            const today = new Date();
            section1FinishDate = addClassDays(today, daysNeeded, 'PM');
        } else {
            // PM started after change: Always 3.75h/day, 4 days per week (Mon-Thu)
            const hoursPerDay = 3.75;
            const hoursDone = daysCompleted * hoursPerDay;
            const hoursRemaining = TOTAL_HOURS - hoursDone;
            const daysNeeded = Math.ceil(hoursRemaining / hoursPerDay);
            
            const today = new Date();
            section1FinishDate = addClassDays(today, daysNeeded, 'PM');
        }
    }
    
    // Calculate Section 1: Days Remaining
    calculateSection1(studentName, daysCompleted, TOTAL_COURSE_DAYS, shift, section1FinishDate);
    
    // Calculate Section 2: Attendance (using real attendance data and shift)
    calculateSection2(studentName, daysCompleted, totalClassesAttended, present, absent, TOTAL_COURSE_CLASSES, shift);
    
    // Calculate Section 3: Hours-Based with Different Durations (considering start date)
    calculateSection3(studentName, daysCompleted, shift, startDate, startedBeforeChange);
    
    // Show all sections
    document.getElementById('section1').classList.remove('hidden');
    document.getElementById('section2').classList.remove('hidden');
    
    // Only show Section 3 if student started before the change
    if (startedBeforeChange) {
        document.getElementById('section3').classList.remove('hidden');
    } else {
        document.getElementById('section3').classList.add('hidden');
    }
    
    // Show PDF button after calculation
    document.getElementById('generatePdfBtn').classList.remove('hidden');
}

// SECTION 1: DAYS REMAINING CALCULATOR
function calculateSection1(studentName, daysCompleted, totalDays, shift, finishDate) {
    // Calculate actual days left based on finish date (counting class days from today)
    const today = new Date();
    let daysLeft = 0;
    let currentDate = new Date(today);
    
    while (currentDate < finishDate) {
        currentDate.setDate(currentDate.getDate() + 1);
        if (isClassDay(currentDate, shift)) {
            daysLeft++;
        }
    }
    
    // Calculate weeks remaining based on shift
    const daysPerWeek = shift === 'AM' ? 5 : 4;
    const weeksLeft = Math.ceil(daysLeft / daysPerWeek);
    
    // Calculate progress percentage
    const progressPercentage = ((daysCompleted / totalDays) * 100).toFixed(1);
    
    // Update UI
    document.getElementById('s1DaysCompleted').textContent = daysCompleted;
    document.getElementById('s1DaysLeft').textContent = daysLeft;
    document.getElementById('s1WeeksLeft').textContent = weeksLeft;
    document.getElementById('s1FinishDate').textContent = formatDate(finishDate);
    
    // Update progress bar
    const progressBar = document.getElementById('s1ProgressBar');
    progressBar.style.width = progressPercentage + '%';
    progressBar.textContent = progressPercentage + '%';
    
    // Console log
    console.log('=== SECTION 1: DAYS REMAINING ===');
    console.log(`Student: ${studentName}`);
    console.log(`Shift: ${shift}`);
    console.log(`Days completed: ${daysCompleted}`);
    console.log(`Days left: ${daysLeft}`);
    console.log(`Weeks left: ${weeksLeft}`);
    console.log(`Finish date: ${formatDate(finishDate)}`);
}

// SECTION 2: ATTENDANCE CALCULATOR
function calculateSection2(studentName, totalDays, totalClasses, present, absent, totalCourseClasses, shift) {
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
    
    // Update current attendance
    document.getElementById('s2CurrentAttendance').textContent = currentAttendanceRate + '%';
    
    // Update basic stats
    document.getElementById('s2ClassesAttended').textContent = present;
    document.getElementById('s2ClassesRemaining').textContent = classesLeft;
    
    // Optimistic scenario
    document.getElementById('s2OptimisticPercent').textContent = optimisticPercentage + '%';
    document.getElementById('s2CourseDays').textContent = totalDays + ' days';
    document.getElementById('s2OptPresent').textContent = present + ' classes';
    document.getElementById('s2OptAbsent').textContent = absent + ' classes';
    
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
    console.log(`Shift: ${shift}`);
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
function calculateSection3(studentName, daysCompletedBy1912, shift, startDate, startedBeforeChange) {
    // Constants based on shift and when they started
    const TOTAL_HOURS = 375;
    let HOURS_PER_DAY_BEFORE, HOURS_PER_DAY_AFTER;
    
    // Determine the hours per day logic
    if (shift === 'AM') {
        // AM: Always 3h/day (no change)
        HOURS_PER_DAY_BEFORE = 3;
        HOURS_PER_DAY_AFTER = 3;
    } else {
        // PM: Different logic based on when they started
        if (startedBeforeChange) {
            // Started before 05/01/2026: 3h → 3.75h
            HOURS_PER_DAY_BEFORE = 3;
            HOURS_PER_DAY_AFTER = 3.75;
        } else {
            // Started after 05/01/2026: Always 3.75h
            HOURS_PER_DAY_BEFORE = 3.75;
            HOURS_PER_DAY_AFTER = 3.75;
        }
    }
    
    // Update section header based on scenario
    const scheduleChangeDate = new Date('2026-01-05');
    let headerText, descriptionText;
    
    if (startedBeforeChange && shift === 'PM') {
        headerText = '⏱️ Section 3: Schedule Change Impact Calculator';
        descriptionText = `Student started before 05/01/2026 → ${HOURS_PER_DAY_BEFORE}h/day changes to ${HOURS_PER_DAY_AFTER}h/day`;
    } else {
        // This section is less relevant for students who started after change
        // We'll hide it in calculateAll()
        headerText = '⏱️ Section 3: Hours-Based Progress Calculator';
        descriptionText = `Current schedule: ${HOURS_PER_DAY_AFTER}h/day`;
    }
    
    document.querySelector('#section3 .section3-header h2').textContent = headerText;
    document.querySelector('#section3 .section3-header p').innerHTML = descriptionText + ' <span id="toggleIcon">▼</span>';
    
    // Step 1: Calculate hours done until schedule change (or until now if after change)
    let hoursDone;
    if (startedBeforeChange) {
        // Calculate hours at old rate (3h/day) until 19/12
        hoursDone = daysCompletedBy1912 * HOURS_PER_DAY_BEFORE;
    } else {
        // Calculate hours at new rate from start
        hoursDone = daysCompletedBy1912 * HOURS_PER_DAY_AFTER;
    }
    
    // Step 2: Calculate hours remaining
    const hoursRemaining = TOTAL_HOURS - hoursDone;
    
    // Step 3: Calculate days needed after schedule change
    const daysNeededAfter = Math.ceil(hoursRemaining / HOURS_PER_DAY_AFTER);
    
    // Step 4: Total course days
    const totalCourseDays = daysCompletedBy1912 + daysNeededAfter;
    
    // Calculate total classes
    const totalClasses = totalCourseDays * 2;
    
    // Calculate progress percentage
    const progressPercentage = ((daysCompletedBy1912 / totalCourseDays) * 100).toFixed(1);
    
    // Calculate finish date
    const today = new Date();
    const finishDate = addClassDays(today, daysNeededAfter, shift);
    
    // Update UI
    
    // Formula breakdown - update labels based on scenario
    document.getElementById('s3HoursDone').textContent = hoursDone + 'h';
    if (startedBeforeChange && shift === 'PM') {
        document.getElementById('s3HoursDoneFormula').textContent = `${daysCompletedBy1912} days × ${HOURS_PER_DAY_BEFORE}h = ${hoursDone}h (before change)`;
    } else {
        document.getElementById('s3HoursDoneFormula').textContent = `${daysCompletedBy1912} days × ${HOURS_PER_DAY_AFTER}h = ${hoursDone}h`;
    }
    
    document.getElementById('s3HoursRemaining').textContent = hoursRemaining + 'h';
    document.getElementById('s3HoursRemainingFormula').textContent = `${TOTAL_HOURS}h - ${hoursDone}h = ${hoursRemaining}h`;
    
    document.getElementById('s3DaysNeeded').textContent = daysNeededAfter + ' days';
    if (startedBeforeChange && shift === 'PM') {
        document.getElementById('s3DaysNeededFormula').textContent = `${hoursRemaining}h ÷ ${HOURS_PER_DAY_AFTER}h = ${daysNeededAfter} days (after change)`;
    } else {
        document.getElementById('s3DaysNeededFormula').textContent = `${hoursRemaining}h ÷ ${HOURS_PER_DAY_AFTER}h = ${daysNeededAfter} days`;
    }
    
    document.getElementById('s3TotalDays').textContent = totalCourseDays + ' days';
    document.getElementById('s3TotalDaysFormula').textContent = `${daysCompletedBy1912} + ${daysNeededAfter} = ${totalCourseDays} days`;
    
    // Stats - update labels
    document.getElementById('s3DaysBy1912').textContent = daysCompletedBy1912;
    document.getElementById('s3DaysAfter0501').textContent = daysNeededAfter;
    document.getElementById('s3TotalCourseDays').textContent = totalCourseDays;
    document.getElementById('s3TotalClasses').textContent = totalClasses;
    
    // Update stat card labels based on scenario
    const statCards = document.querySelectorAll('#section3 .stats-grid .stat-card');
    if (startedBeforeChange && shift === 'PM') {
        statCards[0].querySelector('.stat-label').textContent = 'Days Before Change';
        statCards[0].querySelector('.stat-sublabel').textContent = `@ ${HOURS_PER_DAY_BEFORE}h per day`;
        statCards[1].querySelector('.stat-label').textContent = 'Days After Change';
        statCards[1].querySelector('.stat-sublabel').textContent = `@ ${HOURS_PER_DAY_AFTER}h per day`;
    } else {
        statCards[0].querySelector('.stat-label').textContent = 'Days Completed';
        statCards[0].querySelector('.stat-sublabel').textContent = `@ ${HOURS_PER_DAY_AFTER}h per day`;
        statCards[1].querySelector('.stat-label').textContent = 'Days Remaining';
        statCards[1].querySelector('.stat-sublabel').textContent = `@ ${HOURS_PER_DAY_AFTER}h per day`;
    }
    
    // Progress bar
    const progressBar = document.getElementById('s3ProgressBar');
    progressBar.style.width = progressPercentage + '%';
    progressBar.textContent = progressPercentage + '%';
    
    // Finish date
    document.getElementById('s3FinishDate').textContent = formatDate(finishDate);
    
    // Console log
    console.log('=== SECTION 3: HOURS-BASED CALCULATION ===');
    console.log(`Student: ${studentName}`);
    console.log(`Shift: ${shift}`);
    console.log(`Started before change: ${startedBeforeChange}`);
    console.log(`Course start date: ${formatDate(startDate)}`);
    console.log(`Days completed: ${daysCompletedBy1912}`);
    console.log(`Hours done: ${hoursDone}h`);
    console.log(`Hours remaining: ${hoursRemaining}h`);
    console.log(`Days needed: ${daysNeededAfter}`);
    console.log(`Total course days: ${totalCourseDays}`);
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

// Generate PDF Report

// Generate PDF Report
// Modern PDF Generation with Color Palette
function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get student info
    const studentName = document.getElementById('studentName').value;
    const startDate = document.getElementById('courseStartDate').value;
    const shift = document.getElementById('shift').value;
    const scheduleText = document.getElementById('infoSchedule').textContent;
    const hoursText = document.getElementById('infoHours').textContent;
    
    // Get Section 1 data
    const daysCompleted = document.getElementById('s1DaysCompleted').textContent;
    const daysLeft = document.getElementById('s1DaysLeft').textContent;
    const weeksLeft = document.getElementById('s1WeeksLeft').textContent;
    const finishDate = document.getElementById('s1FinishDate').textContent;
    const progressBar = document.getElementById('s1ProgressBar');
    const progressPercent = parseFloat(progressBar.textContent);
    
    // Get Section 2 data
    const currentAttendance = document.getElementById('s2CurrentAttendance').textContent;
    const classesAttended = document.getElementById('s2ClassesAttended').textContent;
    const classesRemaining = document.getElementById('s2ClassesRemaining').textContent;
    const optimisticPercent = document.getElementById('s2OptimisticPercent').textContent;
    const maxAbsences = document.getElementById('s2MaxAbsences').textContent;
    const absencesTaken = document.getElementById('s2AbsencesTaken').textContent;
    const absencesRemaining = document.getElementById('s2AbsencesRemaining').textContent;
    
    // Color Palette
    const colors = {
        teal: [26, 123, 123],
        tealLight: [232, 245, 245],
        orange: [245, 166, 35],
        orangeLight: [255, 248, 239],
        magenta: [208, 0, 111],
        magentaLight: [252, 232, 243],
        green: [76, 175, 80],
        greenLight: [232, 245, 233],
        gray: [100, 100, 100],
        lightGray: [250, 250, 250],
        white: [255, 255, 255]
    };
    
    let yPos = 0;
    
    // ===== MODERN HEADER =====
    // Gradient background (simulated with overlapping rectangles)
    for (let i = 0; i < 40; i++) {
        const alpha = 1 - (i / 40) * 0.3;
        const color = colors.teal.map(c => Math.min(255, c + i * 1.5));
        doc.setFillColor(color[0], color[1], color[2]);
        doc.rect(0, i, 210, 1, 'F');
    }
    
    // White overlay for text readability
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont(undefined, 'bold');
    doc.text('PROGRESS REPORT', 105, 20, { align: 'center' });
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.text('ICOT College', 105, 28, { align: 'center' });
    
    yPos = 50;
    
    // ===== STUDENT INFO CARD =====
    // Card shadow
    doc.setFillColor(230, 230, 230);
    doc.roundedRect(16, yPos + 1, 178, 28, 3, 3, 'F');
    
    // Card background
    doc.setFillColor(...colors.white);
    doc.roundedRect(15, yPos, 178, 28, 3, 3, 'F');
    
    // Border accent
    doc.setDrawColor(...colors.teal);
    doc.setLineWidth(0.8);
    doc.line(15, yPos, 15, yPos + 28);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('STUDENT', 20, yPos + 6);
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(studentName, 20, yPos + 12);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.text('Shift: ' + shift + '  •  Start: ' + new Date(startDate).toLocaleDateString('en-GB'), 20, yPos + 17);
    doc.text('Schedule: ' + scheduleText.replace(/→/g, 'to'), 20, yPos + 22);
    doc.text('Hours: ' + hoursText.replace(/→/g, 'to'), 20, yPos + 26);
    
    yPos += 38;
    
    // ===== METRICS GRID (2x2) =====
    const metrics = [
        { label: 'Days Completed', value: daysCompleted + '/125', color: colors.teal, bg: colors.tealLight },
        { label: 'Days Remaining', value: daysLeft, color: colors.orange, bg: colors.orangeLight },
        { label: 'Weeks Left', value: '~' + weeksLeft, color: colors.magenta, bg: colors.magentaLight },
        { label: 'Current Attendance', value: currentAttendance, color: colors.teal, bg: colors.tealLight }
    ];
    
    let xPos = 15;
    let gridY = yPos;
    
    for (let i = 0; i < metrics.length; i++) {
        const metric = metrics[i];
        const cardWidth = 86;
        const cardHeight = 22;
        
        if (i === 2) {
            gridY += 28;
            xPos = 15;
        }
        
        // Card shadow
        doc.setFillColor(235, 235, 235);
        doc.roundedRect(xPos + 1, gridY + 1, cardWidth, cardHeight, 2, 2, 'F');
        
        // Card background
        doc.setFillColor(...metric.bg);
        doc.roundedRect(xPos, gridY, cardWidth, cardHeight, 2, 2, 'F');
        
        // Label
        doc.setTextColor(...colors.gray);
        doc.setFontSize(8);
        doc.setFont(undefined, 'normal');
        doc.text(metric.label.toUpperCase(), xPos + 5, gridY + 6);
        
        // Value
        doc.setTextColor(...metric.color);
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text(metric.value, xPos + 5, gridY + 16);
        
        xPos += cardWidth + 7;
    }
    
    yPos = gridY + 28 + 8;
    
    // ===== PROGRESS BAR =====
    doc.setTextColor(...colors.gray);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('COURSE COMPLETION', 15, yPos);
    
    yPos += 5;
    
    // Progress bar background
    doc.setFillColor(240, 240, 240);
    doc.roundedRect(15, yPos, 178, 8, 4, 4, 'F');
    
    // Progress bar fill (gradient effect)
    const progressWidth = (178 * progressPercent) / 100;
    for (let i = 0; i < progressWidth; i++) {
        const ratio = i / progressWidth;
        const r = colors.teal[0] + (colors.magenta[0] - colors.teal[0]) * ratio;
        const g = colors.teal[1] + (colors.magenta[1] - colors.teal[1]) * ratio;
        const b = colors.teal[2] + (colors.magenta[2] - colors.teal[2]) * ratio;
        doc.setFillColor(r, g, b);
        doc.rect(15 + i, yPos, 1, 8, 'F');
    }
    
    // Progress percentage
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text(progressPercent + '%', 15 + progressWidth - 15, yPos + 5.5);
    
    yPos += 15;
    
    // ===== FINISH DATE HIGHLIGHT =====
    // Card shadow
    doc.setFillColor(235, 235, 235);
    doc.roundedRect(16, yPos + 1, 178, 18, 3, 3, 'F');
    
    // Card with gradient border
    doc.setFillColor(...colors.greenLight);
    doc.roundedRect(15, yPos, 178, 18, 3, 3, 'F');
    
    // Left accent bar
    doc.setFillColor(...colors.green);
    doc.roundedRect(15, yPos, 4, 18, 3, 3, 'F');
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.text('ESTIMATED FINISH DATE', 24, yPos + 6);
    
    doc.setTextColor(...colors.green);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text(finishDate, 24, yPos + 14);
    
    doc.setTextColor(...colors.orange);
    doc.setFontSize(7);
    doc.setFont(undefined, 'italic');
    doc.text('* Assumes no extra holidays taken', 110, yPos + 14);
    
    yPos += 26;
    
    // ===== ATTENDANCE SECTION HEADER =====
    doc.setFillColor(...colors.magentaLight);
    doc.rect(0, yPos, 210, 10, 'F');
    
    doc.setTextColor(...colors.magenta);
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('ATTENDANCE ANALYSIS', 15, yPos + 6.5);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.text('85% attendance required', 125, yPos + 6.5);
    
    yPos += 16;
    
    // ===== SCENARIOS SIDE BY SIDE =====
    // Optimistic Scenario
    xPos = 15;
    const scenarioWidth = 86;
    
    // Shadow
    doc.setFillColor(235, 235, 235);
    doc.roundedRect(xPos + 1, yPos + 1, scenarioWidth, 45, 3, 3, 'F');
    
    // Card
    doc.setFillColor(240, 252, 242);
    doc.roundedRect(xPos, yPos, scenarioWidth, 45, 3, 3, 'F');
    
    // Top accent
    doc.setFillColor(76, 175, 80);
    doc.roundedRect(xPos, yPos, scenarioWidth, 3, 3, 3, 'F');
    
    doc.setTextColor(76, 175, 80);
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('Optimistic', xPos + 5, yPos + 10);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(7);
    doc.setFont(undefined, 'italic');
    doc.text('100% attendance from now', xPos + 5, yPos + 15);
    
    doc.setTextColor(76, 175, 80);
    doc.setFontSize(22);
    doc.setFont(undefined, 'bold');
    doc.text(optimisticPercent, xPos + 5, yPos + 30);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(7);
    doc.text('projected attendance', xPos + 5, yPos + 36);
    
    // Realistic Scenario
    xPos = 107;
    
    // Shadow
    doc.setFillColor(235, 235, 235);
    doc.roundedRect(xPos + 1, yPos + 1, scenarioWidth, 45, 3, 3, 'F');
    
    // Card
    doc.setFillColor(...colors.magentaLight);
    doc.roundedRect(xPos, yPos, scenarioWidth, 45, 3, 3, 'F');
    
    // Top accent
    doc.setFillColor(...colors.magenta);
    doc.roundedRect(xPos, yPos, scenarioWidth, 3, 3, 3, 'F');
    
    doc.setTextColor(...colors.magenta);
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('Realistic', xPos + 5, yPos + 10);
    
    doc.setTextColor(...colors.gray);
    doc.setFontSize(7);
    doc.setFont(undefined, 'italic');
    doc.text('To maintain 85% minimum', xPos + 5, yPos + 15);
    
    // Stats
    doc.setFontSize(7);
    doc.setFont(undefined, 'normal');
    doc.text('Max Absences:', xPos + 5, yPos + 22);
    doc.setFont(undefined, 'bold');
    doc.text(maxAbsences, xPos + 65, yPos + 22);
    
    doc.setFont(undefined, 'normal');
    doc.text('Already Taken:', xPos + 5, yPos + 27);
    doc.setFont(undefined, 'bold');
    doc.text(absencesTaken, xPos + 65, yPos + 27);
    
    doc.setFont(undefined, 'normal');
    doc.text('Remaining:', xPos + 5, yPos + 32);
    
    doc.setTextColor(...colors.magenta);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text(absencesRemaining, xPos + 5, yPos + 41);
    
    // ===== FOOTER =====
    yPos = 280;
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.3);
    doc.line(15, yPos, 195, yPos);
    
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(7);
    doc.setFont(undefined, 'italic');
    const now = new Date();
    doc.text('Generated on ' + now.toLocaleDateString('en-GB') + ' at ' + now.toLocaleTimeString('en-GB'), 105, yPos + 4, { align: 'center' });
    
    // Save
    doc.save(studentName.replace(/\s+/g, '_') + '_Progress_Report.pdf');
}