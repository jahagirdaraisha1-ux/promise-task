const cl = console.log;

function snackBar(msg,icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2500,
        showConfirmation: false
    });
}

function hrcall(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            let success = Math.random() >= .5
            if(success){
                let data = `HR Call: Congratulations! Your profile has been shortlisted for the first round.`;
                resolve(data)
            }else{
                let err = `HR Call: Unfortunately, your profile has not been shortlisted.`;
                reject(err)
            }
        },1000)
    })

}

function firstround(){
    return  new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .2
            if(success){
                let data = `First Round: Congratulations! You have successfully cleared the first round.`;
                resolve(data)
            }else{
                let err = `First Round: Unfortunately, you could not clear the basic technical interview.`;
                reject(err)
            }
        },700)
    })
    
}

function secondround(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .2
            if(success){
                let data = `Second Round: Excellent! You have successfully cleared the advanced technical round.`;
                resolve(data)
            }else{
                let err = `Second Round: Unfortunately, your advanced technical knowledge needs improvement.`;
                reject(err)
            }
        },600)
    });
    
}

function thirdround(){
    return new Promise((resolve,reject)=>{
       setTimeout(()=>{
        let success = Math.random() >= .2
        if (success){
             let data = `Final Round: Congratulations! You have been selected for the job.`;
             resolve(data)
        }else{
             let err = `Final Round: Unfortunately, you could not clear the final project explanation round.`;
             reject(err)
        }
       },400)
    })
    
}


// Promise Chaining
hrcall()
    .then(res => {
        cl(res)
        return firstround()
    })
    .then(res => {
        cl(res)
        return secondround()
    })
    .then(res => {
        cl(res)
        return thirdround()
    })
    .then(res =>{
        cl(res)
       snackBar('Congratulations! You are selected for the job!', 'success');

    })
    .catch(err => {
        cl(err)
        snackBar('Sorry! You are not selected. Better luck next time!', 'error');

    })

   