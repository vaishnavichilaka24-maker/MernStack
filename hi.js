function getGrade(marks){
    if(marks >=90){
        return "A";
    }else if(marks >= 75){
        return "B";
    }else if (marks >= 60){
        return "C";
    }else
        return "F";
}

    let studentmarks = 83;
    let grade = getGrade(studentmarks);
    console.log("Marks:",studentmarks);
    console.log("Grade",grade);
