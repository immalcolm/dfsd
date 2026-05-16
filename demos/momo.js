function singerProfile(level, hitpoints, gender, speciality, power) {
    this.level = level
    this.hitpoints = hitpoints
    this.hitpointsRef = function () {
        if (this.hitpoints > 70){
            console.log("Amazing")
        }
        else if(this.hitpoints > 50){
            console.log("Good")
        }else{
            console.log("Needs work")
        }
    }
}

const momo = new singerProfile(5,33,"Female", "Rap", 129)
console.log(`Momo details : ${momo.hitpoints} Level:${momo.level}`);
momo.hitpointsRef()


let singer = new singerProfile(10, 80, "Male", "Pop", 200)

let singer = new singerProfile(15, 90, "Male", "Rock", 300)


const momo = 920384902348903280