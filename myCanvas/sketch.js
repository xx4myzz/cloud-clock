// BEGIN OUTLINING (AND OPTIONALLY WRITING) THE CODE FOR YOUR CLOCK
	// write the code in draw()
	// you only need to write instructions in English
	//  outline (step-by-step/ line-by-line) how you think your clock needs to work with code
	// you can also try to begin coding--that is, writing your code in JavaScript/P5
	// but the most important thing is to outline in as much detail as possible
	// feel free to cut-and-paste modified examples from the clock_examplesAndDraft files

//COMMENTS
	// remember, you can comment and uncomment a whole block of text
	// by selecting the text and pressing command / (mac) or control / (windows)

function setup() {
//   this line sets up the canvas that will be drawn on
// this makes it the size of the browser
// this is the only time you should use windowWidth,windowHeight
// after creating the canvas, use width and height
	createCanvas(windowWidth,windowHeight);
	noStroke();
	rectMode(CENTER);
}

function draw() {
// 	let timeString = hour() + ":" + minute() + ":" + second()
	//console.log(timeString)

//   background(102)
//   textSize(50)
//   fill(0)
// this time string is to help you debug...comment it out in your final submission
//   	text(timeString,500,100)
  
// WRITE YOUR CODE OUTLINE (AND JAVASCRIPT/P5 HERE)
// BETWEEN HERE
	let hour24 = hour();
	let min = minute();
	let sec = second();

	//background
	Sky(hour24);

	//creating 12 hour clock to draw the hour streak "clouds"
	let hour12 = (hour24 % 12 === 0) ? 12 : hour24 % 12;
	HourStreaks(hour12, hour24);

	//minute cloud streak
	//y position based on minutes
	//CloudStreak(y, thickness, col)
	let minY = map(min, 0, 59, height * 0.75, height * 0.18);
	CloudStreak(minY, 40, color(255, 255, 255, 100));
	mCloudStreak(minY + 12, 26, color(255, 255, 255, 70));

	//seconds cloud marker, ticks to right every second
	//SecCloud(x, y)
	let secX = map(sec, 0, 59, width * 0.06, width * 0.94);
	SecCloud(secX, minY - 5);

// AND HERE
// your outline should he commented out, so use these: //
}

//Sky function for the background, i want to mimic the actual sky
//morning: light blue/orange hues for sunrise
//afternoon: sky blue and white clouds for midday
//evening: pale dark blue and pink for sunset
//night: deep blue for night
function Sky(hour24){
	let topC;
	let bottomC;
	if (hour24 >= 5 && hour24 < 12) {
    	topC = color(141, 213, 231); //pale sky blue
    	bottomC = color(251, 196, 124); //sunrise orange
  	} else if (hour24 >= 12 && hour24 < 17) {
    	topC = color(180, 205, 255); //sky blue
    	bottomC = color(200, 230, 255); //diff shade of blue
  	} else if (hour24 >= 17 && hour24 < 21) {
    	topC = color(135, 165, 220); //darker blue
    	bottomC = color(200, 150, 170); //sunset pinkish hue
  	} else {
    	topC = color(20, 35, 70); //navy
    	bottomC = color(20, 35, 70); //navy, but has the haze from below
  	}
	//need gradient to blend the two colors
	for (let y = 0; y < height; y++) {
    	const c = lerpColor(topC, bottomC, y / height);
    	stroke(c);
    	line(0, y, width, y);
  	}
	//adding a hazy overlay for visual effect
  	noStroke();
  	for (let y = 0; y < height; y += 3) {
    	fill(255, map(y, 0, height, 0, 40));
    	rect(width / 2, y + 1.5, width, 3);
  	}	
}

//streaks of "clouds" that represent the current hour
//i was thinking of visualizing the path of clouds
//what it would like if clouds left behind a trail
function HourStreaks(hr, hour24) {

	//creating phases for the time of day bc i want the color of the cloud streaks to be similar to real life
	let phase;
	if (hour24 >= 5 && hour24 < 12) {
  		phase = "morning";
	} else if (hour24 >= 12 && hour24 < 17) {
  		phase = "afternoon";
	} else if (hour24 >= 17 && hour24 < 21) {
  		phase = "evening";
	} else {
		phase = "night";
	}

	//loop for streaks 
	//i want the bottom streak to be further from margin than the top streak to be like looking at horizon, sky does not start from bottom of your view
	for (let i = 0; i < hr; i++) {
 		let y;
  		if (hr === 1) {
    		y = height * 0.45;
  		} else {
    		y = map(i, 0, hr - 1, height * 0.15, height * 0.75);
  		}
		let alpha = 90 + i * 6; //change alpha to mimic perspective and atmosphere, base alpha is 90
		CloudStreak(y, 18, hStreakColor(phase, alpha));
	}
}

//function for drawing streak, center x and make length 90% of canvas
function CloudStreak(y, thickness, col) {
	noStroke();
	fill(col);
	rect(width * 0.50, y, width * 0.90, thickness, thickness * 0.5);
}

//minute streak has a longer lower streak to look kind of like a cloud
//helpful for differentiating lower streak from the hourly streaks esp in afternoon when all are white
function mCloudStreak(y, thickness, col) {
	noStroke();
	fill(col);
	rect(width * 0.50, y, width * 0.92, thickness, thickness * 0.5);
}

//function for color of hourly streaks
function hStreakColor(phase, alpha) {
	switch (phase) {
		case "morning":
    	  return color(255, 216, 156, alpha);

		case "afternoon":
    	  return color(255, 255, 255, alpha);

		case "evening":
    	  return color(255, 140, 170, alpha);

    	default:
      	  return color(120, 160, 220, alpha);
  }
}

//a cloud marker that ticks every second
function SecCloud(x, y) {
  noStroke();
  fill(255, 230);
  ellipse(x, y + 8, 30);

  fill(255, 220);
  ellipse(x - 18, y + 11, 20);
  ellipse(x + 18, y + 11, 20);

  fill(255, 245);
  ellipse(x - 13, y + 2, 12);
  ellipse(x + 13, y + 2, 12);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
