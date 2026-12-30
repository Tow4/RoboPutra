
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const canvas = document.getElementById("robotCanvas");
    if (!canvas) {
        console.log("ROBOPUTRA page loaded.");
        return;
    }
    
    const ctx = canvas.getContext("2d");

    const theta1Input = document.getElementById("theta1");
    const theta2Input = document.getElementById("theta2");

    const link1Input = document.getElementById("link1");
    const link2Input = document.getElementById("link2");

    const theta1Value = document.getElementById("theta1Value");
    const theta2Value = document.getElementById("theta2Value");

    const link1Value = document.getElementById("link1Value");
    const link2Value = document.getElementById("link2Value");

    const xPosition = document.getElementById("xPosition");
    const yPosition = document.getElementById("yPosition");
    const reachPosition = document.getElementById("reachPosition");

    const resetButton = document.getElementById("resetButton");


    // =====================================
    // 2. CONVERT DEGREES TO RADIANS
    // =====================================

    function toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }


    // =====================================
    // 3. CALCULATE FORWARD KINEMATICS
    // =====================================

    function calculateFK() {

        const theta1 = Number(theta1Input.value);
        const theta2 = Number(theta2Input.value);

        const L1 = Number(link1Input.value);
        const L2 = Number(link2Input.value);

        const angle1 = toRadians(theta1);
        const angle2 = toRadians(theta2);

        // Calculate the end-effector coordinates
        const x =
            L1 * Math.cos(angle1) +
            L2 * Math.cos(angle1 + angle2);

        const y =
            L1 * Math.sin(angle1) +
            L2 * Math.sin(angle1 + angle2);

        // Calculate the distance from the base
        const reach = Math.sqrt((x * x) + (y * y));

        return {
            theta1,
            theta2,
            L1,
            L2,
            x,
            y,
            reach
        };
    }


    // =====================================
    // 4. DRAW ROBOT ARM ON CANVAS
    // =====================================

    function drawRobot(data) {

        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        // Draw background
        ctx.fillStyle = "#F5F8FC";
        ctx.fillRect(0, 0, width, height);

        // Draw grid
        ctx.strokeStyle = "#E3EAF2";
        ctx.lineWidth = 1;

        for (let x = 0; x <= width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        for (let y = 0; y <= height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Robot base position
        const baseX = width / 2;
        const baseY = height / 2;
        const scale = 0.58;

        // Convert mathematical coordinates into canvas coordinates
        // Canvas y increases downward, so mathematical y is inverted.

        const joint1X =
            baseX + data.L1 * scale * Math.cos(toRadians(data.theta1));

        const joint1Y =
            baseY - data.L1 * scale * Math.sin(toRadians(data.theta1));

        const endX =
            baseX + data.x * scale;

        const endY =
            baseY - data.y * scale;


        // Draw coordinate axes
        ctx.strokeStyle = "#94A3B8";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);

        ctx.beginPath();
        ctx.moveTo(20, baseY);
        ctx.lineTo(width - 20, baseY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(baseX, 20);
        ctx.lineTo(baseX, height - 20);
        ctx.stroke();

        ctx.setLineDash([]);


        // Draw first link
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.lineTo(joint1X, joint1Y);

        ctx.strokeStyle = "#159B8B";
        ctx.lineWidth = 12;
        ctx.lineCap = "round";
        ctx.stroke();


        // Draw second link
        ctx.beginPath();
        ctx.moveTo(joint1X, joint1Y);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = "#E6A23C";
        ctx.lineWidth = 12;
        ctx.lineCap = "round";
        ctx.stroke();


        // Draw robot base
        ctx.beginPath();
        ctx.arc(baseX, baseY, 18, 0, Math.PI * 2);
        ctx.fillStyle = "#10243D";
        ctx.fill();


        // Draw first joint
        ctx.beginPath();
        ctx.arc(joint1X, joint1Y, 12, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();

        ctx.strokeStyle = "#159B8B";
        ctx.lineWidth = 5;
        ctx.stroke();


        // Draw end-effector
        ctx.beginPath();
        ctx.arc(endX, endY, 11, 0, Math.PI * 2);
        ctx.fillStyle = "#E45D6A";
        ctx.fill();


        // Draw coordinate labels
        ctx.fillStyle = "#10243D";
        ctx.font = "bold 14px Arial";

        ctx.fillText("Base", baseX + 20, baseY + 25);
        ctx.fillText("Joint 1", joint1X + 15, joint1Y - 12);
        ctx.fillText("End-effector", endX + 15, endY - 12);

    }


    // =====================================
    // 5. UPDATE DISPLAYED VALUES
    // =====================================

    function updateSimulator() {

        const data = calculateFK();

        // Update slider values
        theta1Value.textContent = data.theta1 + "°";
        theta2Value.textContent = data.theta2 + "°";

        link1Value.textContent = data.L1;
        link2Value.textContent = data.L2;

        // Update end-effector results
        xPosition.textContent = data.x.toFixed(2);
        yPosition.textContent = data.y.toFixed(2);
        reachPosition.textContent = data.reach.toFixed(2);

        // Redraw the robot
        drawRobot(data);
    }


    // =====================================
    // 6. LISTEN FOR SLIDER CHANGES
    // =====================================

    theta1Input.addEventListener("input", updateSimulator);
    theta2Input.addEventListener("input", updateSimulator);

    link1Input.addEventListener("input", updateSimulator);
    link2Input.addEventListener("input", updateSimulator);


    // =====================================
    // 7. RESET SIMULATOR
    // =====================================

    resetButton.addEventListener("click", function () {

        theta1Input.value = 45;
        theta2Input.value = 60;

        link1Input.value = 150;
        link2Input.value = 120;

        updateSimulator();
    });


    // =====================================
    // 8. INITIAL SIMULATION
    // =====================================

    updateSimulator();

    console.log("ROBOPUTRA FK Simulator is running!");

});
