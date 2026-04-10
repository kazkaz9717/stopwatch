'use strict';

{
    const timer = document.getElementById('timer');
    const start = document.getElementById('start');
    const stop = document.getElementById('stop');
    const reset = document.getElementById('reset');

    let startTime;
    let timeoutId = null;
    let elapsedTime = 0;

    function countUp() {
        const t = Date.now() - startTime + elapsedTime;

        const h = Math.floor(t / 3600000);
        const m = Math.floor((t % 3600000) / 60000);
        const s = Math.floor((t % 60000) / 1000);
        const ms = Math.floor((t % 1000) / 100);

        timer.textContent = `${h}:${m}:${s}:${ms}`;

        timeoutId = setTimeout(countUp, 100);
    }

    function setButtonStateInitial() {
        start.classList.remove('inactive');
        stop.classList.add('inactive');
        reset.classList.add('inactive');
    }

    function setButtonStateRunning() {
        start.classList.add('inactive');
        stop.classList.remove('inactive');
        reset.classList.add('inactive');
    }

    function setButtonStateStopped() {
        start.classList.remove('inactive');
        stop.classList.add('inactive');
        reset.classList.remove('inactive');
    }

    setButtonStateInitial();

    start.addEventListener('click', () => {
        if (timeoutId) return;
        setButtonStateRunning();
        startTime = Date.now();
        countUp();
    });

    stop.addEventListener('click', () => {
        setButtonStateStopped();
        clearTimeout(timeoutId);
        timeoutId = null;
        elapsedTime += Date.now() - startTime;
    });

    reset.addEventListener('click', () => {
        setButtonStateInitial();
        clearTimeout(timeoutId);
        timeoutId = null;
        timer.textContent = '0:0:0:0';
        elapsedTime = 0;
    });
}