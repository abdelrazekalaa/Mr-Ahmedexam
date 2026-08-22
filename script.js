const exams = [

    "https://docs.google.com/forms/d/e/1FAIpQLScWoX4p6Cr73Ltrnw5yUzmT9tKU81P6jBflV-BtHEYLuhr6pQ/viewform?usp=publish-editor", // 01 - First Primary
    "https://docs.google.com/forms/d/e/1FAIpQLSeEtL3LVO8_jffdih4spOuTWOLi1drCpMolspgTsokMC_-8uQ/viewform?usp=publish-editor", // 02 - Second Primary
    "", // 03 - Third Primary
    "", // 04 - Fourth Primary
    "", // 05 - Fifth Primary
    "", // 06 - Sixth Primary

    "", // 07 - First Preparatory
    "", // 08 - Second Preparatory
    "", // 09 - Third Preparatory

    "", // 10 - First Secondary
    "", // 11 - Second Secondary
    ""  // 12 - Third Secondary

];


function startExam(index) {

    const examLink = exams[index];

    if (!examLink) {

        alert("This exam is not available yet.");

        return;
    }

    window.open(examLink, "_blank");

}