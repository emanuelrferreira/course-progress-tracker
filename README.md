# 📊 Course Progress Tracker

A comprehensive single-page application designed to track student progress, calculate attendance requirements, and project course completion dates for ICOT (Irish College of Technology).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🌟 Features

### 📅 Section 1: Days Remaining Calculator
- Calculates remaining days based on 125 total course days
- Projects estimated finish date considering:
  - Irish public holidays
  - Schedule changes (Mon-Fri → Mon-Thu after 05/01/2026)
  - Holiday break (20/12/2025 - 04/01/2026)
- Visual progress bar
- Week calculations for easy planning

### 👥 Section 2: Attendance Analysis
- **Current Attendance Rate**: Real-time calculation based on student data
- **Optimistic Scenario**: Projects attendance assuming 100% presence from now on
- **Realistic Scenario**: Calculates maximum absences allowed to maintain 85% attendance
- Color-coded warnings:
  - 🔴 Red: Already exceeded maximum absences
  - 🟠 Orange: ≤5 absences remaining (warning)
  - 🟣 Magenta: On track

### ⏱️ Section 3: Hours-Based Progress Calculator (Collapsible)
- Accounts for different class durations:
  - 3h/day until 19/12/2025
  - 3.75h/day from 05/01/2026
- Step-by-step formula breakdown
- Total course hours: 375h
- Detailed calculation transparency

## 🚀 Quick Start

### Installation

1. Clone the repository:
```bash
git clone https://github.com/emanuelrferreira/course-progress-tracker.git
cd course-progress-tracker
```

2. Open `index.html` in your web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

That's it! No build process or dependencies required.

## 📋 Usage

### Input Data Required

**Student Information:**
- Student Name
- Total of Days (TD) - days completed so far

**Attendance Data:**
- Total of Classes (TC) - total classes attended so far
- Present (P) - number of classes attended
- Absent (A) - number of classes missed

### Example

```
Student Name: João Silva
Total of Days: 106
Total of Classes: 212
Present: 178
Absent: 34
```

Click **"Calculate All"** to see:
- Days remaining: 19
- Estimated finish date: 02/02/2026
- Current attendance: 83.96%
- Absences remaining: 3 classes

## 🏗️ Project Structure

```
course-progress-tracker/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # All calculation logic
└── README.md           # This file
```

## 🎨 Customization

### Changing Course Parameters

Edit `script.js` to modify:

```javascript
// Total course days
const TOTAL_COURSE_DAYS = 125;

// Total course classes
const TOTAL_COURSE_CLASSES = 250;

// Holiday break dates
const holidayStart = new Date('2025-12-20');
const holidayEnd = new Date('2026-01-04');

// Schedule change date
const scheduleChangeDate = new Date('2026-01-05');
```

### Adding Irish Holidays

Update the `irishHolidays` array in `script.js`:

```javascript
const irishHolidays = [
    '2025-01-01',  // New Year's Day
    '2025-03-17',  // St. Patrick's Day
    // Add more holidays here
];
```

### Changing School Colors

Modify the CSS variables in `style.css`:

```css
/* School Colors */
.teal { background: #1a7b7b; }
.orange { background: #f5a623; }
.magenta { background: #d0006f; }
```

## 🧮 Calculation Logic

### Section 1: Simple Days Calculation
```
Days Remaining = 125 - Days Completed
Finish Date = Today + Days Remaining (considering holidays & schedule)
```

### Section 2: Attendance (ICOT Formula)
```
Current Attendance = Present ÷ Total Classes
Optimistic Projection = (Present + Classes Left) ÷ (Total Classes + Classes Left)
Max Absences = Total Course Classes × 0.15
Absences Remaining = Max Absences - Absences Taken
```

### Section 3: Hours-Based Calculation
```
1. Hours Done = Days Completed × 3h
2. Hours Remaining = 375h - Hours Done
3. Days Needed = Hours Remaining ÷ 3.75h
4. Total Course Days = Days Completed + Days Needed
```

## 📱 Responsive Design

The application is fully responsive and works on:
- 💻 Desktop (1200px+)
- 📱 Tablet (768px - 1199px)
- 📱 Mobile (< 768px)

## 🌍 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- Designed for ICOT (Irish College of Technology)
- Built to handle Irish academic calendar and holiday schedules
- Inspired by the need for accurate student progress tracking

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Made by Emanuel Ferreira
