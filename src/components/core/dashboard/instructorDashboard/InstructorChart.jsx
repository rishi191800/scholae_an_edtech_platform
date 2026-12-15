import { useMemo, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

// Register the necessary components for Chart.js
Chart.register(...registerables);

const InstructorChart = ({ courses = [] }) => {
    const [currentChart, setCurrentChart] = useState("students");

    // Generate deterministic distinct colors for each course slice
    const generateChartColors = (numberColors) => {
        const colors = [];
        for (let i = 0; i < numberColors; i++) {
            const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
                Math.random() * 256
            )}, ${Math.floor(Math.random() * 256)})`
            colors.push(color)
        }
        return colors;
    };

    const chartDataStudents = {
        labels: courses.map((course) => course.courseName),
        datasets: [
            {
                data: courses.map((course) => course.totalStudentsEnrolled),
                backgroundColor: generateChartColors(courses.length),
            },
        ],
    };

    const chartDataIncome = {
        labels: courses.map((course) => course.courseName),
        datasets: [
            {
                data: courses.map((course) => course.totalMoneyEarnedFromThisCourse),
                backgroundColor: generateChartColors(courses.length),
            },
        ],
    };

    // Options for the chart
    const options = {
        maintainAspectRatio: false,
        responsive: true,
    };

    return (
        <div className="flex h-[400px] min-w-0 flex-1 flex-col gap-y-4 overflow-hidden rounded-md bg-richblack-800 p-6 md:h-full">
            <p className="text-lg font-bold text-richblack-5">Visualize</p>
            <div className="space-x-4 font-semibold">
                {/* Button to switch to student charts */}
                <button onClick={() => setCurrentChart("students")} className={`cursor-pointer rounded-sm p-1 px-3 transition-all duration-200 ${currentChart === "students" ? "bg-richblack-700 text-yellow-50" : "text-yellow-400"}`}>Students</button>

                {/* Button to switch to income charts */}
                <button onClick={() => setCurrentChart("income")} className={`cursor-pointer rounded-sm p-1 px-3 transition-all duration-200 ${currentChart === "income" ? "bg-richblack-700 text-yellow-50" : "text-yellow-400"}`}>Income</button>
            </div>

            <div className="relative mx-auto min-h-0 w-full flex-1">
                {/* Render the pie chart based on selected chart */}
                <Pie data={currentChart === "students" ? chartDataStudents : chartDataIncome} options={options}/>
            </div>
        </div>
    );
};

export default InstructorChart;