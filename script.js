/* SURVIVAL CHART */

new Chart(

  document.getElementById("survivalChart"),

  {
    type:"doughnut",

    data:{

      labels:[
        "Survived",
        "Not Survived"
      ],

      datasets:[{

        data:[342,549],

        backgroundColor:[
          "#00c853",
          "#ff1744"
        ]

      }]

    }

  }

);

/* GENDER CHART */

new Chart(

  document.getElementById("genderChart"),

  {
    type:"pie",

    data:{

      labels:[
        "Male",
        "Female"
      ],

      datasets:[{

        data:[577,314],

        backgroundColor:[
          "#2196f3",
          "#e91e63"
        ]

      }]

    }

  }

);

/* CLASS CHART */

new Chart(

  document.getElementById("classChart"),

  {
    type:"bar",

    data:{

      labels:[
        "First Class",
        "Second Class",
        "Third Class"
      ],

      datasets:[{

        label:"Passengers",

        data:[216,184,491],

        backgroundColor:[
          "#7c4dff",
          "#00bcd4",
          "#ff9800"
        ],

        borderRadius:10

      }]

    },

    options:{

      responsive:true,

      plugins:{
        legend:{
          display:false
        }
      }

    }

  }

);

/* AGE CHART */

new Chart(

  document.getElementById("ageChart"),

  {
    type:"line",

    data:{

      labels:[
        "0-10",
        "11-20",
        "21-30",
        "31-40",
        "41-50",
        "51+"
      ],

      datasets:[{

        label:"Passengers",

        data:[60,120,300,220,130,61],

        borderColor:"#00bcd4",

        backgroundColor:"rgba(0,188,212,0.2)",

        fill:true,

        tension:0.4

      }]

    }

  }

);