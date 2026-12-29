let brithday = document.getElementById("date");
        let result = document.getElementById("result");

        function calculateAge(){
            const birthdayValue = brithday.value;
            if (birthdayValue === "") {
                alert("Please enter your birthday");
            } else {
                const age = getAge(birthdayValue);
                result.textContent = age;
            }
        }

        function getAge(birthdayValue){
            let currentDate = new Date();
            let brithdayDate = new Date(birthdayValue);
            let age = currentDate.getFullYear()-brithdayDate.getFullYear();   

            return age;
        }