# ROBOPUTRA — Forward Kinematics Educational Website

**Understand How Robots Move.**

## 1. Project Overview

ROBOPUTRA is an educational website developed to introduce and explain the fundamentals of Forward Kinematics (FK) in robotics.

The website provides structured learning materials, educational videos, and an interactive robot arm simulator to help learners understand how a robot's joint angles and link lengths determine its end-effector position.

It is designed for three learning levels:
- Junior learners (Beginner)
- High school learners (Intermediate)
- Undergraduate and professional learners (Advanced)

## 2. Project Objectives

- Introduce the fundamental concepts of Forward Kinematics.
- Provide learning materials suitable for different educational levels.
- Explain the relationship between joint angles, link lengths, and end-effector position.
- Encourage hands-on learning through an interactive robot arm simulator.

## 3. Key Features

### Home
Provides an introduction to ROBOPUTRA and the fundamentals of Forward Kinematics.

### Learn FK
Explains important robotics terminology, mathematical equations, and transformation concepts.

### Video Lessons
Provides educational videos for beginner, intermediate, and advanced learners.

### Interactive Simulator
Allows users to adjust two robot joint angles and link lengths to observe the resulting end-effector position.

### Reflection
Presents the team's reflection on designing ROBOPUTRA, adapting explanations across three audiences, and collaborating on the video series.

### About
Introduces the project, its objectives, acknowledgments, and references.

## 4. Technologies Used

- HTML5 — Website structure
- CSS3 — Website styling and responsive layout
- JavaScript — Interactive functionality and Forward Kinematics calculations
- HTML Canvas — Robot arm visualisation
- Git and GitHub — Version control and project hosting
- GitHub Pages — Website deployment

## 5. Forward Kinematics Formula

For a two-link planar robot arm:

**X-coordinate:**

x = L₁ cos(θ₁) + L₂ cos(θ₁ + θ₂)

**Y-coordinate:**

y = L₁ sin(θ₁) + L₂ sin(θ₁ + θ₂)

Where:
- L₁ and L₂ represent the lengths of the robot links.
- θ₁ and θ₂ represent the joint angles.
- x and y represent the end-effector position.

## 6. Project Structure

```text
Robotics-Education-Website/
├── index.html
├── concepts.html
├── videos.html
├── simulator.html
├── reflection.html
├── about.html
├── style.css
├── script.js
└── assets/
    ├── videos/
    └── images/
```

## 7. How to Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.

## 8. Live Website

[Visit ROBOPUTRA](https://eichaaaaisyah.github.io/roboputra/)

## 9. Contributors

227513 - MUHAMAD TOWA BIN MUHAMAD BUHARI
227730 - NUR QYSTINA SYAFIERA BINTI ABDULLAH
227286 - AHMAD AFIQ BIN FAHMI AZAR
228729 - NURAIN AISYAH BINTI MOHD FAIZAL

## 10. Acknowledgments

We also thank our lecturer, Dr. Nazleen Syahira Binti Mohd Suhaimi, and everyone who supported the development of this educational project.
