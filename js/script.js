let secondArrow = document.querySelector('.s'),
    minuteArrow = document.querySelector('.m'),
    hourArrow = document.querySelector('.h'),
    hourNumbers = document.querySelector('.hours'),
    minuteNumbers = document.querySelector('.minutes');


function clock() {
    let time = new Date(),
        seconds = time.getSeconds() * 6,
        minutes = time.getMinutes() * 6,
        hours = time.getHours() * 30;
        secondArrow.style.transform = `rotate(${seconds}deg)`;
        minuteArrow.style.transform = `rotate(${minutes}deg)`;
        hourArrow.style.transform = `rotate(${hours}deg)`;

        hourNumbers.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours();
        minuteNumbers.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes();
        setTimeout(() => {
            clock()
        }, 1000);

}


clock()


let links = document.querySelectorAll('.tabsItem'),
    tabs = document.querySelectorAll('.tabsContentItem');

for(let i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function() {
        for(let j = 0; j < links.length; j++) {
            links[j].classList.remove('active')
            tabs[j].classList.remove('active');
        }
        links[i].classList.add('active');
        tabs[i].classList.add('active');
    })
}


let secondWatch = document.querySelector('.stopwatch__seconds'),
    minuteWatch = document.querySelector('.stopwatch__minutes'),
    hoursWatch = document.querySelector('.stopwatch__hours'),
    hours = document.querySelector('.stopwatch__hours'),
    btn = document.querySelector('.stopwatch__btn'),
    span = document.querySelector('.tabsLink__span');


let count = 0;
let minuteCount = 0;
let hourCount = 0;

btn.addEventListener('click', function(){
    if (btn.innerHTML === 'start') {
        btn.innerHTML = 'stop';
        span.classList.add('active');
        setTimeout(() => timer(btn, count), 1000)
    }else if(btn.innerHTML === 'stop') {
        btn.innerHTML = 'clear';
        span.classList.remove('active');
        span.classList.add('active_clear');
    }else {
        btn.innerHTML = 'start';
        span.classList.remove('active_clear');
        secondWatch.innerHTML = minuteWatch.innerHTML = hoursWatch.innerHTML = '00';
    }
})

function timer(btn, count) {
    if(btn.innerHTML === 'stop') {
      if(count == 59) {
          count = '00';
          secondWatch.innerHTML = count;
          if(minuteWatch.innerHTML == 59) {
              minuteCount = '00';
              minuteWatch.innerHTML = minuteCount;
              if( hoursWatch.innerHTML < 9) {
                  hourCount++;
                  hoursWatch.innerHTML = `0${hourCount}`;
              }else {
                  hourCount++;
                  hoursWatch.innerHTML = hourCount
              }
          }else if(minuteCount < 9) {
              minuteCount++;
              minuteWatch.innerHTML = `0${minuteCount}`;
          }else {
              minuteCount++;
              minuteWatch.innerHTML = minuteCount;
          }
      }else if(count < 9) {
          count++;
          secondWatch.innerHTML = `0${count}`;
      }else {
          count++
          secondWatch.innerHTML = count;
      }
        setTimeout(() => timer(btn, count), 1000)
    }
}