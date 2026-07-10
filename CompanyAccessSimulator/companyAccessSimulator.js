const companyName = "TechNova"

function department(){
    let deptName = "Engineering"
    function team(){
        let teamName = "Backend Team"
        console.log(`Company: ${companyName}, Department: ${deptName}, Team: ${teamName}`) //Company: TechNova, Department: Engineering, Team: Backend Team
    }
    return team()
}
department()
team()