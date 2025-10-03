(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"fairy_atlas_1", frames: [[0,0,1280,720],[852,722,787,483],[1708,0,295,495],[852,1207,479,346],[1641,652,365,548],[1641,1202,206,184],[1282,0,424,650],[0,722,850,850]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib._722e83a05c7e746687c5bcfffa42322f = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.корзина2 = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.крылолевое = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.крылоправое = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.крылья2 = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.телобабочки = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.фея3 = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.pngwingcom2 = function() {
	this.initialize(ss["fairy_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Символ22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.корзина2();
	this.instance.setTransform(7.6,0,0.5298,0.5298,1.7032);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ22, new cjs.Rectangle(0,0,424.4,268.2), null);


(lib.Символ12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.pngwingcom2();
	this.instance.setTransform(0,0,0.208,0.208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ12, new cjs.Rectangle(0,0,176.8,176.8), null);


(lib.Символ10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.крылоправое();
	this.instance.setTransform(0,0,0.3194,0.3194);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ10, new cjs.Rectangle(0,0,153,110.5), null);


(lib.Символ9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.крылолевое();
	this.instance.setTransform(0,0,0.3112,0.3112);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ9, new cjs.Rectangle(0,0,91.8,154.1), null);


(lib.Символ1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.крылья2();
	this.instance.setTransform(0,0,0.7321,0.7321);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ1, new cjs.Rectangle(0,0,267.2,401.2), null);


(lib.krylia = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ1();
	this.instance.setTransform(133.6,200.6,1,1,0,0,0,133.6,200.6);

	this.instance_1 = new lib.крылья2();
	this.instance_1.setTransform(0,0,0.7321,0.7321);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.9472},0).wait(1).to({scaleX:0.8944},0).wait(1).to({scaleX:0.8416},0).wait(1).to({scaleX:0.7888},0).wait(1).to({scaleX:0.736},0).wait(1).to({scaleX:0.6832,x:133.55},0).wait(1).to({scaleX:0.6304},0).wait(1).to({scaleX:0.5776},0).wait(1).to({scaleX:0.5248},0).wait(1).to({scaleX:0.472},0).wait(1).to({scaleX:0.4192,x:133.6},0).wait(1).to({scaleX:0.4894},0).wait(1).to({scaleX:0.5597,x:133.55},0).wait(1).to({scaleX:0.63},0).wait(1).to({scaleX:0.7002,x:133.6},0).wait(1).to({scaleX:0.7705},0).wait(1).to({scaleX:0.8407,x:133.55},0).wait(1).to({scaleX:0.911},0).wait(1).to({scaleX:0.9813,x:133.6},0).wait(1).to({scaleX:1.0515,x:133.65},0).wait(1).to({scaleX:1.1218,x:133.6},0).wait(1).to({scaleX:1.1921},0).wait(1).to({scaleX:1.2623,x:133.65},0).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-35,0,337.3,401.2);


(lib.fairy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.фея3();
	this.instance.setTransform(0,60.3);

	this.instance_1 = new lib.krylia();
	this.instance_1.setTransform(149.15,200.6,1,1,0,0,0,133.6,200.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fairy, new cjs.Rectangle(0,0,424,710.3), null);


(lib.колесо = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.pngwingcom2();
	this.instance.setTransform(0,0,0.208,0.208);

	this.instance_1 = new lib.Символ12();
	this.instance_1.setTransform(88.4,88.4,1,1,0,0,0,88.4,88.4);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},64).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(64).to({_off:false},0).wait(1).to({rotation:-15,x:88.45,y:88.35},0).wait(1).to({rotation:-30,x:88.4},0).wait(1).to({rotation:-45,y:88.4},0).wait(1).to({rotation:-60},0).wait(1).to({rotation:-75,x:88.45},0).wait(1).to({rotation:-90,x:88.4},0).wait(1).to({rotation:-67.5},0).wait(1).to({rotation:-45},0).wait(1).to({rotation:-22.5,y:88.35},0).wait(1).to({rotation:0,y:88.4},0).wait(1).to({rotation:18,x:88.35},0).wait(1).to({rotation:36},0).wait(1).to({rotation:54,x:88.4},0).wait(1).to({rotation:72},0).wait(1).to({rotation:90},0).wait(1).to({rotation:112.5,y:88.35},0).wait(1).to({rotation:135,y:88.4},0).wait(1).to({rotation:157.5},0).wait(1).to({rotation:180},0).wait(1).to({rotation:174.375},0).wait(1).to({rotation:168.75,x:88.35},0).wait(1).to({rotation:163.125,x:88.4,y:88.35},0).wait(1).to({rotation:157.5,y:88.4},0).wait(1).to({rotation:151.875,y:88.35},0).wait(1).to({rotation:146.25},0).wait(1).to({rotation:140.625,x:88.35,y:88.4},0).wait(1).to({rotation:135,x:88.4},0).wait(1).to({rotation:126.4287,x:88.35},0).wait(1).to({rotation:117.8575,x:88.4},0).wait(1).to({rotation:109.2862,x:88.35},0).wait(1).to({rotation:100.7149,y:88.35},0).wait(1).to({rotation:92.1436,y:88.4},0).wait(1).to({rotation:83.5724,y:88.45},0).wait(1).to({rotation:75.0011,x:88.4},0).wait(1).to({rotation:64.2867,x:88.35,y:88.4},0).wait(1).to({rotation:53.5722,y:88.45},0).wait(1).to({rotation:42.8578},0).wait(1).to({rotation:32.1433},0).wait(1).to({rotation:21.4289,x:88.4},0).wait(1).to({rotation:10.7144,x:88.35},0).wait(1).to({rotation:0,x:88.4,y:88.4},0).wait(1).to({rotation:-8.5714},0).wait(1).to({rotation:-17.1427,y:88.35},0).wait(1).to({rotation:-25.7141,y:88.4},0).wait(1).to({rotation:-34.2854,x:88.45},0).wait(1).to({rotation:-42.8568,y:88.35},0).wait(1).to({rotation:-51.4281,x:88.4},0).wait(1).to({rotation:-59.9995,y:88.4},0).wait(1).to({rotation:-72.4996,x:88.45},0).wait(1).to({rotation:-84.9997,x:88.4},0).wait(1).to({rotation:-97.4998,x:88.35,y:88.35},0).wait(1).to({rotation:-109.9998,y:88.4},0).wait(1).to({rotation:-122.4999},0).wait(1).to({rotation:-135,x:88.4},0).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.6,-36.6,250,250);


(lib.Символ23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ22();
	this.instance.setTransform(212.2,134.1,1,1,0,0,0,212.2,134.1);

	this.instance_1 = new lib.колесо();
	this.instance_1.setTransform(126.8,276.3,1,1,0,0,0,88.4,88.4);

	this.instance_2 = new lib.колесо();
	this.instance_2.setTransform(317.8,276.3,1,1,0,0,0,88.4,88.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ23, new cjs.Rectangle(0,0,424.4,364.7), null);


(lib.Символ6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ10();
	this.instance.setTransform(17,48.1,1,1,0,0,0,17,48.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:76.5,regY:55.3,scaleX:0.9675,x:74.55,y:55.3},0).wait(1).to({scaleX:0.935,x:72.65},0).wait(1).to({scaleX:0.9025,x:70.7},0).wait(1).to({scaleX:0.87,x:68.75},0).wait(1).to({scaleX:0.8375,x:66.8},0).wait(1).to({scaleX:0.805,x:64.9},0).wait(1).to({scaleX:0.7725,x:62.95},0).wait(1).to({scaleX:0.7399,x:61},0).wait(1).to({scaleX:0.7074,x:59.05},0).wait(1).to({scaleX:0.6749,x:57.15},0).wait(1).to({scaleX:0.6424,x:55.2},0).wait(1).to({scaleX:0.6099,x:53.25},0).wait(1).to({scaleX:0.6428,x:55.2},0).wait(1).to({scaleX:0.6757,x:57.2},0).wait(1).to({scaleX:0.7086,x:59.15},0).wait(1).to({scaleX:0.7415,x:61.05},0).wait(1).to({scaleX:0.7744,x:63.05},0).wait(1).to({scaleX:0.8073,x:65},0).wait(1).to({scaleX:0.8401,x:66.95},0).wait(1).to({scaleX:0.873,x:68.95},0).wait(1).to({scaleX:0.9059,x:70.85},0).wait(1).to({scaleX:0.9388,x:72.8},0).wait(1).to({scaleX:0.9717,x:74.8},0).wait(1).to({scaleX:1.0046,x:76.8},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,153.6,110.5);


(lib.Символ5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ9();
	this.instance.setTransform(84.1,135.2,1,1,0,0,0,84.1,135.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:45.9,regY:77,scaleX:0.9577,x:47.5,y:77},0).wait(1).to({scaleX:0.9154,x:49.1},0).wait(1).to({scaleX:0.8731,x:50.7},0).wait(1).to({scaleX:0.8308,x:52.35},0).wait(1).to({scaleX:0.7884,x:53.95},0).wait(1).to({scaleX:0.7461,x:55.6},0).wait(1).to({scaleX:0.7038,x:57.2},0).wait(1).to({scaleX:0.6615,x:58.8},0).wait(1).to({scaleX:0.6192,x:60.4},0).wait(1).to({scaleX:0.5769,x:62.05},0).wait(1).to({scaleX:0.5346,x:63.65},0).wait(1).to({scaleX:0.4923,x:65.3},0).wait(1).to({scaleX:0.5346,x:63.65},0).wait(1).to({scaleX:0.577,x:62.05},0).wait(1).to({scaleX:0.6194,x:60.45},0).wait(1).to({scaleX:0.6617,x:58.75},0).wait(1).to({scaleX:0.7041,x:57.15},0).wait(1).to({scaleX:0.7464,x:55.55},0).wait(1).to({scaleX:0.7888,x:53.95},0).wait(1).to({scaleX:0.8312,x:52.3},0).wait(1).to({scaleX:0.8735,x:50.7},0).wait(1).to({scaleX:0.9159,x:49.1},0).wait(1).to({scaleX:0.9582,x:47.5},0).wait(1).to({scaleX:1.0006,x:45.9},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,91.8,154.1);


(lib.Символ11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.телобабочки();
	this.instance.setTransform(13.95,74.5,0.6621,0.6621,-8.7436);

	this.instance_1 = new lib.Символ6();
	this.instance_1.setTransform(63.1,75.75);

	this.instance_2 = new lib.Символ5();
	this.instance_2.setTransform(45.9,77,1,1,0,0,0,45.9,77);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ11, new cjs.Rectangle(0,0,216.1,194.9), null);


(lib.бабочка = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ11();
	this.instance.setTransform(84.8,284.7,1,1,0,0,0,108,97.5);

	this.instance_1 = new lib.телобабочки();
	this.instance_1.setTransform(13.95,74.5,0.6621,0.6621,-8.7436);

	this.instance_2 = new lib.Символ6();
	this.instance_2.setTransform(63.1,75.75);

	this.instance_3 = new lib.Символ5();
	this.instance_3.setTransform(45.9,77,1,1,0,0,0,45.9,77);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:108.3,x:121.85,y:299.3},0).wait(1).to({x:159.15,y:312.7},0).wait(1).to({x:196.65,y:325.4},0).wait(1).to({x:234.45,y:337.3},0).wait(1).to({x:272.45,y:348.4},0).wait(1).to({x:310.8,y:358.3},0).wait(1).to({x:349.55,y:366.55},0).wait(1).to({x:388.9,y:368.6},0).wait(1).to({x:427.95,y:362.2},0).wait(1).to({x:466.15,y:351.6},0).wait(1).to({x:503.05,y:337.25},0).wait(1).to({x:538,y:318.65},0).wait(1).to({x:569.8,y:295.15},0).wait(1).to({x:596.45,y:265.9},0).wait(1).to({x:619.65,y:233.8},0).wait(1).to({x:643.95,y:202.6},0).wait(1).to({x:669.05,y:171.9},0).wait(1).to({x:694.9,y:141.85},0).wait(1).to({x:721.6,y:112.6},0).wait(1).to({x:749.55,y:84.6},0).wait(1).to({x:779.3,y:58.5},0).wait(1).to({x:806.95,y:30.15},0).wait(1).to({x:831.75,y:-0.75},0).wait(1).to({x:854.35,y:-33.3},0).wait(1).to({x:874.95,y:-67.05},0).wait(1).to({x:892.7,y:-102.5},0).wait(1).to({x:911.85,y:-135},0).wait(1).to({x:924.35,y:-171.9},0).wait(1).to({x:937.9,y:-208.35},0).wait(1).to({x:952.8,y:-244.35},0).wait(1).to({x:970.2,y:-279.2},0).wait(1).to({x:995.05,y:-309.1},0).wait(1).to({x:1023.25,y:-335.9},0).wait(1).to({x:1055.2,y:-358.05},0).wait(1).to({x:1090.75,y:-373.65},0).wait(1).to({x:1122.55,y:-396.05},0).wait(1).to({x:1151.4,y:-422.1},0).wait(1).to({x:1176.55,y:-451.85},0).wait(1).to({x:1197.15,y:-484.85},0).wait(1).to({x:1215.7,y:-519.1},0).wait(1).to({x:1233,y:-554},0).wait(1).to({x:1249.4,y:-589.3},0).wait(1).to({x:1264.9,y:-625},0).wait(1).to({x:1279.05,y:-661.35},0).wait(1).to({x:1300.7,y:-688.4},0).wait(1).to({x:1322.45,y:-715.55},0).wait(1).to({x:1344.15,y:-742.6},0).wait(1).to({x:1368.2,y:-765.4},0).wait(1).to({x:1402.75,y:-768.75},0).wait(1).to({x:1437.2,y:-773.2},0).wait(1).to({x:1471.6,y:-777.9},0).wait(1).to({x:1505.3,y:-785.9},0).wait(1).to({x:1535.45,y:-802.95},0).wait(1).to({x:1562,y:-824.75},0).wait(1).to({x:1591.95,y:-842.35},0).wait(1).to({x:1621.85,y:-860.05},0).wait(1).to({x:1651.7,y:-877.85},0).wait(1).to({x:1681.5,y:-895.75},0).wait(1).to({x:1711.2,y:-913.8},0).wait(1).to({x:1740.75,y:-931.95},0).wait(1).to({x:1770.25,y:-950.35},0).wait(1).to({x:1799.5,y:-969.05},0).wait(1).to({x:1828.1,y:-988.8},0).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-23.2,-1086.3,1959.1000000000001,1552.3);


// stage content:
(lib.фея = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.instance = new lib.Символ23();
	this.instance.setTransform(995.2,1274.5,1,1,0,0,0,212.2,182.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(118).to({_off:false},0).wait(1).to({regX:221.4,regY:200.7,x:1005.95,y:1265.35},0).wait(1).to({x:1007.5,y:1237.85},0).wait(1).to({x:1009.1,y:1210.35},0).wait(1).to({x:1010.65,y:1182.85},0).wait(1).to({x:1012.2,y:1155.35},0).wait(1).to({x:1013.8,y:1127.85},0).wait(1).to({x:1015.35,y:1100.35},0).wait(1).to({x:1016.9,y:1072.85},0).wait(1).to({x:1018.5,y:1045.35},0).wait(1).to({x:1020.05,y:1017.85},0).wait(1).to({x:1021.6,y:990.35},0).wait(1).to({x:1023.2,y:962.85},0).wait(1).to({x:1024.75,y:935.35},0).wait(1).to({x:1026.3,y:907.85},0).wait(1).to({x:1027.9,y:880.35},0).wait(5));

	// Слой_23
	this.instance_1 = new lib.корзина2();
	this.instance_1.setTransform(813.15,660.4,0.5298,0.5298,1.7032);

	this.instance_2 = new lib.Символ22();
	this.instance_2.setTransform(1020.45,805.5,1,1,0,0,0,212.2,134.1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{x:813.15,y:660.4}}]}).to({state:[{t:this.instance_1,p:{x:816.95,y:669.25}}]},64).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(19));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(65).to({_off:false},0).wait(1).to({x:997},0).wait(1).to({x:973.55},0).wait(1).to({x:950.1},0).wait(1).to({x:926.65},0).wait(1).to({x:903.2},0).wait(1).to({x:879.75},0).wait(1).to({x:856.35},0).wait(1).to({x:832.9},0).wait(1).to({x:809.45},0).wait(1).to({x:786},0).wait(1).to({x:762.55},0).wait(1).to({x:739.1},0).wait(1).to({x:715.65},0).wait(1).to({x:692.25},0).wait(1).to({x:668.8},0).wait(1).to({x:645.35},0).wait(1).to({x:621.9},0).wait(1).to({x:598.45},0).wait(1).to({x:575},0).wait(1).to({x:551.6},0).wait(1).to({x:528.15},0).wait(1).to({x:504.7},0).wait(1).to({x:481.25},0).wait(1).to({x:457.8},0).wait(1).to({x:434.35},0).wait(1).to({x:410.9},0).wait(1).to({x:387.5},0).wait(1).to({x:364.05},0).wait(1).to({x:340.6},0).wait(1).to({x:317.15},0).wait(1).to({x:293.7},0).wait(1).to({x:270.25},0).wait(1).to({x:246.8},0).wait(1).to({x:223.4},0).wait(1).to({x:200},0).wait(1).to({x:176.55},0).wait(1).to({x:153.1},0).wait(1).to({x:129.65},0).wait(1).to({x:106.2},0).wait(1).to({x:82.8},0).wait(1).to({x:59.35},0).wait(1).to({x:35.9},0).wait(1).to({x:12.45},0).wait(1).to({x:-11},0).wait(1).to({x:-34.45},0).wait(1).to({x:-57.9},0).wait(1).to({x:-81.3},0).wait(1).to({x:-104.75},0).wait(1).to({x:-128.2},0).wait(1).to({x:-151.65},0).wait(1).to({x:-175.1},0).wait(1).to({x:-198.55},0).wait(1).to({x:-222},0).to({_off:true},1).wait(19));

	// Слой_22
	this.instance_3 = new lib.колесо();
	this.instance_3.setTransform(931.75,947.7,1,1,0,0,0,88.4,88.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(66).to({x:908.35},0).wait(1).to({x:884.95},0).wait(1).to({x:861.6},0).wait(1).to({x:838.2},0).wait(1).to({x:814.8},0).wait(1).to({x:791.45},0).wait(1).to({x:768.05},0).wait(1).to({x:744.7},0).wait(1).to({x:721.3},0).wait(1).to({x:697.9},0).wait(1).to({x:674.55},0).wait(1).to({x:651.15},0).wait(1).to({x:627.8},0).wait(1).to({x:604.4},0).wait(1).to({x:581},0).wait(1).to({x:557.65},0).wait(1).to({x:534.25},0).wait(1).to({x:510.9},0).wait(1).to({x:487.5},0).wait(1).to({x:464.1},0).wait(1).to({x:440.75},0).wait(1).to({x:417.35},0).wait(1).to({x:394},0).wait(1).to({x:370.6},0).wait(1).to({x:347.2},0).wait(1).to({x:323.85},0).wait(1).to({x:300.45},0).wait(1).to({x:277.1},0).wait(1).to({x:253.7},0).wait(1).to({x:230.3},0).wait(1).to({x:206.95},0).wait(1).to({x:183.55},0).wait(1).to({x:160.2},0).wait(1).to({x:136.8},0).wait(1).to({x:113.4},0).wait(1).to({x:90.05},0).wait(1).to({x:66.7},0).wait(1).to({x:43.35},0).wait(1).to({x:19.95},0).wait(1).to({x:-3.45},0).wait(1).to({x:-26.8},0).wait(1).to({x:-50.2},0).wait(1).to({x:-73.55},0).wait(1).to({x:-96.95},0).wait(1).to({x:-120.35},0).wait(1).to({x:-143.7},0).wait(1).to({x:-167.1},0).wait(1).to({x:-190.45},0).wait(1).to({x:-213.85},0).wait(1).to({x:-237.25},0).wait(1).to({x:-260.6},0).wait(1).to({x:-284},0).wait(1).to({x:-307.4},0).to({_off:true},1).wait(19));

	// Слой_21
	this.instance_4 = new lib.колесо();
	this.instance_4.setTransform(1122.75,947.7,1,1,0,0,0,88.4,88.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(66).to({x:1099.35},0).wait(1).to({x:1075.95},0).wait(1).to({x:1052.6},0).wait(1).to({x:1029.2},0).wait(1).to({x:1005.8},0).wait(1).to({x:982.45},0).wait(1).to({x:959.05},0).wait(1).to({x:935.7},0).wait(1).to({x:912.3},0).wait(1).to({x:888.9},0).wait(1).to({x:865.55},0).wait(1).to({x:842.15},0).wait(1).to({x:818.8},0).wait(1).to({x:795.4},0).wait(1).to({x:772},0).wait(1).to({x:748.65},0).wait(1).to({x:725.25},0).wait(1).to({x:701.9},0).wait(1).to({x:678.5},0).wait(1).to({x:655.1},0).wait(1).to({x:631.75},0).wait(1).to({x:608.35},0).wait(1).to({x:585},0).wait(1).to({x:561.6},0).wait(1).to({x:538.2},0).wait(1).to({x:514.85},0).wait(1).to({x:491.45},0).wait(1).to({x:468.1},0).wait(1).to({x:444.7},0).wait(1).to({x:421.3},0).wait(1).to({x:397.95},0).wait(1).to({x:374.55},0).wait(1).to({x:351.2},0).wait(1).to({x:327.8},0).wait(1).to({x:304.4},0).wait(1).to({x:281.05},0).wait(1).to({x:257.65},0).wait(1).to({x:234.3},0).wait(1).to({x:210.9},0).wait(1).to({x:187.5},0).wait(1).to({x:164.15},0).wait(1).to({x:140.75},0).wait(1).to({x:117.4},0).wait(1).to({x:94},0).wait(1).to({x:70.65},0).wait(1).to({x:47.3},0).wait(1).to({x:23.9},0).wait(1).to({x:0.55},0).wait(1).to({x:-22.85},0).wait(1).to({x:-46.25},0).wait(1).to({x:-69.6},0).wait(1).to({x:-93},0).wait(1).to({x:-116.4},0).to({_off:true},1).wait(19));

	// Слой_5
	this.instance_5 = new lib.бабочка();
	this.instance_5.setTransform(934.85,682.7,0.6283,0.6283,-65.9649,0,0,434.4,139.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({regX:956.6,regY:-310.1,rotation:-65.9646,x:814.55,y:228.8},0).wait(1).to({x:814.25,y:189.4},0).wait(1).to({x:808.45,y:150.45},0).wait(1).to({x:796.25,y:113.05},0).wait(1).to({x:777.5,y:78.45},0).wait(1).to({x:752.7,y:47.85},0).wait(1).to({x:723.25,y:21.8},0).wait(1).to({x:690.35,y:0.1},0).wait(1).to({x:655.15,y:-17.6},0).wait(1).to({x:618.5,y:-31.95},0).wait(1).to({x:580.8,y:-43.5},0).wait(1).to({x:542.45,y:-52.7},0).wait(1).to({x:517.15,y:-47.8},0).wait(1).to({x:491.65,y:-44.05},0).wait(1).to({x:466.05,y:-41.1},0).wait(1).to({x:440.35,y:-38.9},0).wait(1).to({x:414.6,y:-37.55},0).wait(1).to({x:388.8,y:-37.15},0).wait(1).to({x:363,y:-38.05},0).wait(1).to({x:337.4,y:-40.95},0).wait(1).to({x:312.55,y:-47.65},0).wait(1).to({x:293.8,y:-64.25},0).wait(1).to({x:279.15,y:-85.25},0).wait(1).to({x:259.5,y:-101.9},0).wait(1).to({x:237.7,y:-115.65},0).wait(1).to({x:214.7,y:-127.4},0).wait(1).to({x:191,y:-137.45},0).wait(1).to({x:166.6,y:-145.85},0).wait(1).to({x:141.65,y:-152.4},0).wait(1).to({x:120.3,y:-159.65},0).wait(1).to({x:100.15,y:-169.85},0).wait(1).to({x:81.15,y:-182},0).wait(1).to({x:63.3,y:-195.75},0).wait(1).to({x:46.8,y:-211.2},0).wait(1).to({x:32.1,y:-228.3},0).wait(1).to({x:19.7,y:-247.15},0).wait(1).to({x:10.35,y:-267.7},0).wait(1).to({x:5.1,y:-289.6},0).wait(1).to({x:4.65,y:-312.15},0).wait(1).to({x:8.35,y:-334.4},0).wait(1).to({x:11.85,y:-356.7},0).wait(1).to({x:14.35,y:-379.15},0).wait(1).to({x:15.65,y:-401.7},0).wait(1).to({x:15.2,y:-424.3},0).wait(1).to({x:12.1,y:-446.65},0).wait(1).to({x:0.95,y:-465.25},0).wait(1).to({y:-488.25},0).wait(1).to({x:-2.95,y:-510.95},0).wait(1).to({x:-9,y:-533.2},0).wait(1).to({x:-16.85,y:-554.85},0).wait(1).to({x:-26.35,y:-575.85},0).wait(1).to({x:-37.4,y:-596.1},0).wait(1).to({x:-50.05,y:-615.35},0).wait(1).to({x:-64.3,y:-633.4},0).wait(1).to({x:-80.15,y:-650.15},0).wait(1).to({x:-97.65,y:-665.2},0).wait(1).to({x:-116.6,y:-678.25},0).wait(1).to({x:-136.65,y:-689.65},0).wait(1).to({x:-156.8,y:-700.85},0).wait(1).to({x:-176.95,y:-712},0).wait(1).to({x:-197.15,y:-723.15},0).wait(1).to({x:-217.4,y:-734.2},0).wait(1).to({x:-237.65,y:-745.2},0).wait(1).to({x:-258,y:-756},0).wait(1).to({x:-278.65,y:-766.3},0).to({_off:true},1).wait(72));

	// Слой_4
	this.instance_6 = new lib.бабочка();
	this.instance_6.setTransform(470.75,995.65,0.6858,0.6858,0,60.0001,-119.9999,106.7,97.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({regX:956.6,regY:-310.1,skewX:59.9995,skewY:-120.0005,x:440.3,y:337.7},0).wait(1).to({x:457.9,y:322.5},0).wait(1).to({x:473.75,y:305.55},0).wait(1).to({x:487.55,y:286.9},0).wait(1).to({x:499.2,y:266.8},0).wait(1).to({x:508.55,y:245.5},0).wait(1).to({x:515.6,y:223.4},0).wait(1).to({x:520.55,y:200.7},0).wait(1).to({x:523.5,y:177.65},0).wait(1).to({x:524.75,y:154.45},0).wait(1).to({x:524.45,y:131.2},0).wait(1).to({x:522.8,y:108.05},0).wait(1).to({x:519.95,y:85},0).wait(1).to({x:516.05,y:62.05},0).wait(1).to({x:511.3,y:39.35},0).wait(1).to({x:478.05,y:23},0).wait(1).to({x:444,y:8.4},0).wait(1).to({x:409.65,y:-5.65},0).wait(1).to({x:378.25,y:-25.25},0).wait(1).to({x:349.4,y:-48.45},0).wait(1).to({x:324.2,y:-75.6},0).wait(1).to({x:307.9,y:-108.55},0).wait(1).to({x:305.5,y:-145.4},0).wait(1).to({x:310.35,y:-182.15},0).wait(1).to({x:319.6,y:-218.05},0).wait(1).to({x:333.4,y:-252.4},0).wait(1).to({x:351.6,y:-288.05},0).wait(1).to({x:373.35,y:-321.75},0).wait(1).to({x:397.25,y:-353.9},0).wait(1).to({x:423,y:-384.55},0).wait(1).to({x:450.75,y:-413.5},0).wait(1).to({x:480.6,y:-440.25},0).wait(1).to({x:512.9,y:-463.9},0).wait(1).to({x:548.1,y:-483.05},0).wait(1).to({x:586.3,y:-494.9},0).wait(1).to({x:626.2,y:-498.1},0).wait(1).to({x:666.3,y:-499.5},0).wait(1).to({x:706.35,y:-499.6},0).wait(1).to({x:746.4,y:-497.6},0).wait(1).to({x:785.05,y:-488.95},0).wait(1).to({x:840,y:-465.4},0).wait(1).to({x:898.65,y:-453.25},0).wait(1).to({x:958.55,y:-450.9},0).wait(1).to({x:1017.65,y:-460.1},0).wait(1).to({x:1072.5,y:-483.95},0).wait(1).to({x:1116.7,y:-524.1},0).wait(1).to({x:1154.3,y:-568.6},0).wait(1).to({x:1208.1,y:-595.05},0).wait(1).to({x:1263.4,y:-618.35},0).wait(1).to({x:1320.2,y:-637.75},0).wait(1).to({x:1379.15,y:-648.25},0).wait(1).to({x:1438.9,y:-644.65},0).wait(1).to({x:1494.75,y:-624.25},0).wait(1).to({x:1508.8,y:-647.65},0).wait(1).to({x:1522.9,y:-671},0).wait(1).to({x:1537,y:-694.3},0).wait(1).to({x:1551.1,y:-717.7},0).wait(1).to({x:1565.25,y:-741},0).wait(1).to({x:1579.4,y:-764.35},0).wait(1).to({x:1593.55,y:-787.7},0).wait(1).to({x:1607.75,y:-811},0).wait(1).to({x:1622,y:-834.25},0).wait(1).to({x:1636.35,y:-857.5},0).wait(1).to({x:1651.2,y:-880.35},0).wait(1).to({regX:108,regY:97.6,skewX:59.9996,skewY:-120.0004,x:470.8,y:1091.95},0).to({_off:true},1).wait(72));

	// Слой_3
	this.instance_7 = new lib.бабочка();
	this.instance_7.setTransform(1572.45,904.8,0.5973,0.5973,-75.0016,0,0,13,48.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({regX:956.6,regY:-310.1,rotation:-75.0003,x:1486.35,y:301.85},0).wait(1).to({x:1461.65,y:297.4},0).wait(1).to({x:1437.35,y:291.35},0).wait(1).to({x:1413.5,y:283.6},0).wait(1).to({x:1390.35,y:273.9},0).wait(1).to({x:1368.2,y:262.2},0).wait(1).to({x:1347.25,y:248.45},0).wait(1).to({x:1327.8,y:232.6},0).wait(1).to({x:1310.1,y:214.85},0).wait(1).to({x:1294.35,y:195.4},0).wait(1).to({x:1280.55,y:174.4},0).wait(1).to({x:1268.8,y:152.3},0).wait(1).to({x:1258.95,y:129.25},0).wait(1).to({x:1250.9,y:105.5},0).wait(1).to({x:1244.5,y:81.25},0).wait(1).to({x:1239.55,y:56.65},0).wait(1).to({x:1236,y:31.85},0).wait(1).to({x:1233.55,y:6.85},0).wait(1).to({x:1256.05,y:-4.55},0).wait(1).to({x:1279.5,y:-13.85},0).wait(1).to({x:1303.25,y:-22.5},0).wait(1).to({x:1325.7,y:-34.1},0).wait(1).to({x:1347.1,y:-47.45},0).wait(1).to({x:1367.15,y:-62.85},0).wait(1).to({x:1383.2,y:-82.1},0).wait(1).to({x:1393.1,y:-105.35},0).wait(1).to({x:1400.5,y:-129.5},0).wait(1).to({x:1404.85,y:-154.35},0).wait(1).to({x:1404.95,y:-179.6},0).wait(1).to({x:1403.95,y:-204.85},0).wait(1).to({x:1402.7,y:-230.05},0).wait(1).to({x:1401.35,y:-255.3},0).wait(1).to({x:1399.75,y:-280.55},0).wait(1).to({x:1395,y:-309.05},0).wait(1).to({x:1386.4,y:-336.65},0).wait(1).to({x:1375.2,y:-363.4},0).wait(1).to({x:1361.75,y:-389},0).wait(1).to({x:1345.95,y:-413.25},0).wait(1).to({x:1327.55,y:-435.6},0).wait(1).to({x:1306.3,y:-455.2},0).wait(1).to({x:1281.9,y:-470.8},0).wait(1).to({x:1254.75,y:-480.7},0).wait(1).to({x:1226.1,y:-484.15},0).wait(1).to({x:1197.2,y:-486.35},0).wait(1).to({x:1168.3,y:-488.9},0).wait(1).to({x:1139.55,y:-491.85},0).wait(1).to({x:1110.75,y:-495.45},0).wait(1).to({x:1082.55,y:-501.6},0).wait(1).to({x:1055.25,y:-500.8},0).wait(1).to({x:1027.95,y:-502.55},0).wait(1).to({x:1000.8,y:-505.9},0).wait(1).to({x:973.85,y:-510.6},0).wait(1).to({x:947.1,y:-516.5},0).wait(1).to({x:920.75,y:-523.75},0).wait(1).to({x:894.8,y:-532.45},0).wait(1).to({x:869.45,y:-542.85},0).wait(1).to({x:845.05,y:-555.2},0).wait(1).to({x:822.05,y:-569.95},0).wait(1).to({x:801.2,y:-587.7},0).wait(1).to({x:782.95,y:-608},0).wait(1).to({x:765.05,y:-628.65},0).wait(1).to({x:747.3,y:-649.5},0).wait(1).to({x:729.8,y:-670.55},0).wait(1).to({x:712.7,y:-691.95},0).wait(1).to({x:697.4,y:-714.6},0).to({_off:true},1).wait(72));

	// Слой_12
	this.instance_8 = new lib.бабочка();
	this.instance_8.setTransform(108,982.6,1,1,0,0,0,108,97.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({regX:956.6,regY:-310.1,x:987.9,y:574.55},0).wait(1).to({x:1019.2,y:573.15},0).wait(1).to({x:1050.45,y:570.75},0).wait(1).to({x:1081.6,y:567.25},0).wait(1).to({x:1112.55,y:562.45},0).wait(1).to({x:1143.25,y:556.3},0).wait(1).to({x:1173.6,y:548.6},0).wait(1).to({x:1203.5,y:539.25},0).wait(1).to({x:1232.75,y:528.05},0).wait(1).to({x:1261.15,y:514.8},0).wait(1).to({x:1288.45,y:499.45},0).wait(1).to({x:1314.35,y:481.9},0).wait(1).to({x:1338.65,y:462.05},0).wait(1).to({x:1360.9,y:440.05},0).wait(1).to({x:1381,y:416.05},0).wait(1).to({x:1398.7,y:390.2},0).wait(1).to({x:1413.9,y:362.85},0).wait(1).to({x:1426.7,y:334.25},0).wait(1).to({x:1437.15,y:304.7},0).wait(1).to({x:1452.25,y:268.5},0).wait(1).to({x:1472.2,y:234.35},0).wait(1).to({x:1494,y:201.3},0).wait(1).to({x:1517,y:169.15},0).wait(1).to({x:1541.05,y:137.7},0).wait(1).to({x:1560.75,y:103.6},0).wait(1).to({x:1565.75,y:64.7},0).wait(1).to({x:1541.45,y:36.4},0).wait(1).to({x:1502.25,y:35.7},0).wait(1).to({x:1464.05,y:45.8},0).wait(1).to({x:1426.55,y:58.65},0).wait(1).to({x:1388.5,y:69.55},0).wait(1).to({x:1350.1,y:79.15},0).wait(1).to({x:1311.4,y:87.45},0).wait(1).to({x:1272.45,y:94.2},0).wait(1).to({x:1233.05,y:98.4},0).wait(1).to({x:1193.55,y:97.35},0).wait(1).to({x:1166.55,y:73.7},0).wait(1).to({x:1166.35,y:34.3},0).wait(1).to({x:1177.15,y:-3.65},0).wait(1).to({x:1196.9,y:-37.9},0).wait(1).to({x:1222.1,y:-68.4},0).wait(1).to({x:1247.65,y:-98.55},0).wait(1).to({x:1273.4,y:-128.75},0).wait(1).to({x:1299.2,y:-158.7},0).wait(1).to({x:1325.25,y:-188.5},0).wait(1).to({x:1357.6,y:-211.1},0).wait(1).to({x:1387.6,y:-236.85},0).wait(1).to({x:1414.45,y:-265.95},0).wait(1).to({x:1436.1,y:-298.95},0).wait(1).to({x:1445.8,y:-336.9},0).wait(1).to({x:1428.85,y:-371.35},0).wait(1).to({x:1394,y:-389.65},0).wait(1).to({x:1355.85,y:-400.15},0).wait(1).to({x:1317.65,y:-410.5},0).wait(1).to({x:1279.45,y:-420.9},0).wait(1).to({x:1241.3,y:-431.35},0).wait(1).to({x:1203.15,y:-441.85},0).wait(1).to({x:1165,y:-452.45},0).wait(1).to({x:1126.9,y:-463.15},0).wait(1).to({x:1089,y:-474.05},0).wait(1).to({x:1051.25,y:-486.45},0).wait(1).to({x:1014.35,y:-500.85},0).wait(1).to({x:978.75,y:-518.05},0).to({_off:true},1).wait(74));

	// фея
	this.instance_9 = new lib.fairy();
	this.instance_9.setTransform(1749.5,264.75,0.6488,0.6488,-21.4743,0,0,211.8,353.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({regX:202.3,regY:355.1,rotation:-21.4748,x:1730.25,y:280.7},0).wait(1).to({x:1716.3,y:293.5},0).wait(1).to({x:1702.1,y:306.1},0).wait(1).to({x:1687.8,y:318.5},0).wait(1).to({x:1673.3,y:330.75},0).wait(1).to({x:1658.6,y:342.75},0).wait(1).to({x:1643.75,y:354.5},0).wait(1).to({x:1628.7,y:366},0).wait(1).to({x:1613.45,y:377.3},0).wait(1).to({x:1598,y:388.25},0).wait(1).to({x:1582.35,y:398.95},0).wait(1).to({x:1566.45,y:409.35},0).wait(1).to({x:1550.4,y:419.4},0).wait(1).to({x:1534.1,y:429.1},0).wait(1).to({x:1517.65,y:438.45},0).wait(1).to({x:1500.9,y:447.4},0).wait(1).to({x:1483.95,y:455.9},0).wait(1).to({x:1466.8,y:464},0).wait(1).to({x:1449.45,y:471.6},0).wait(1).to({x:1431.85,y:478.7},0).wait(1).to({x:1414.05,y:485.25},0).wait(1).to({x:1396.1,y:491.3},0).wait(1).to({x:1377.95,y:496.7},0).wait(1).to({x:1359.6,y:501.55},0).wait(1).to({x:1341.1,y:505.7},0).wait(1).to({x:1322.5,y:509.2},0).wait(1).to({x:1303.75,y:512},0).wait(1).to({x:1284.9,y:514.1},0).wait(1).to({x:1266,y:515.4},0).wait(1).to({x:1247.05,y:516},0).wait(1).to({x:1228.05,y:515.8},0).wait(1).to({x:1209.15,y:514.85},0).wait(1).to({x:1190.3,y:513.15},0).wait(1).to({x:1171.45,y:510.6},0).wait(1).to({rotation:-19.4542,x:1153.25,y:507.65},0).wait(1).to({rotation:-17.4335,x:1134.95,y:504.65},0).wait(1).to({rotation:-15.4129,x:1116.85,y:501.65},0).wait(1).to({rotation:-13.3923,x:1098.6,y:498.65},0).wait(1).to({rotation:-11.3717,x:1080.35,y:495.65},0).wait(1).to({rotation:-9.351,x:1062.2,y:492.7},0).wait(1).to({rotation:-7.3304,x:1044,y:489.7},0).wait(1).to({rotation:-5.3098,x:1025.15,y:486.6},0).wait(1).to({rotation:-3.2891,x:1037.7,y:499.15},0).wait(1).to({rotation:-1.2685,x:1050.35,y:512.2},0).wait(1).to({rotation:0.7521,x:1058.6,y:528.05},0).wait(1).to({rotation:2.7728,x:1053.8,y:545.1},0).wait(1).to({x:1044.75,y:560.7},0).wait(1).to({x:1040.4,y:578.5},0).wait(1).to({x:1037.25,y:596.6},0).wait(1).to({x:1031.55,y:613},0).wait(1).to({x:1021.15,y:628.05},0).wait(1).to({x:1015.75,y:645.45},0).wait(1).to({x:1018.75,y:663.3},0).wait(1).to({x:1031.45,y:676.2},0).wait(1).to({x:1048.25,y:683.55},0).wait(1).to({x:1047.8,y:691.85},0).wait(1).to({x:1029.5,y:690.6},0).wait(1).to({x:1011.3,y:688.1},0).wait(1).to({x:1013.65,y:688.55},0).wait(1).to({x:1016,y:688.95},0).wait(1).to({x:1018.3,y:689.35},0).wait(1).to({x:1018.5,y:689.4},0).wait(1).to({x:1015.95,y:688.95},0).wait(1).to({x:1013.7,y:688.55},0).wait(1).to({x:1011.3,y:688.1},0).wait(1).to({x:987.15,y:688.15},0).wait(1).to({x:962.95,y:688.2},0).wait(1).to({x:938.75,y:688.25},0).wait(1).to({x:914.55,y:688.3},0).wait(1).to({x:890.35},0).wait(1).to({x:866.15,y:688.35},0).wait(1).to({x:841.95,y:688.4},0).wait(1).to({x:817.75,y:688.45},0).wait(1).to({x:793.55,y:688.5},0).wait(1).to({x:769.35},0).wait(1).to({x:745.15,y:688.55},0).wait(1).to({x:720.95,y:688.6},0).wait(1).to({x:696.75,y:688.65},0).wait(1).to({x:672.55},0).wait(1).to({x:648.4,y:688.7},0).wait(1).to({x:624.15,y:688.75},0).wait(1).to({x:599.95},0).wait(1).to({x:575.75,y:688.8},0).wait(1).to({x:551.55,y:688.85},0).wait(1).to({x:527.35},0).wait(1).to({x:503.2,y:688.9},0).wait(1).to({x:478.95},0).wait(1).to({x:454.75,y:688.95},0).wait(1).to({x:430.55},0).wait(1).to({x:406.4,y:689},0).wait(1).to({x:382.2},0).wait(1).to({x:358,y:689.05},0).wait(1).to({x:333.8},0).wait(1).to({x:309.6,y:689.1},0).wait(1).to({x:285.4},0).wait(1).to({x:261.2,y:689.15},0).wait(1).to({x:237},0).wait(1).to({x:212.85},0).wait(1).to({x:188.6,y:689.2},0).wait(1).to({x:164.4},0).wait(1).to({x:140.2},0).wait(1).to({x:116.1},0).wait(1).to({x:91.9},0).wait(1).to({x:67.7},0).wait(1).to({x:43.5,y:689.25},0).wait(1).to({x:19.3,y:689.2},0).wait(1).to({x:-4.9},0).wait(1).to({x:-29.1},0).wait(1).to({x:-53.3},0).wait(1).to({x:-77.5},0).wait(1).to({x:-101.7,y:689.15},0).wait(1).to({x:-125.9,y:689.1},0).wait(1).to({x:-150.1},0).wait(1).to({x:-174.3,y:689},0).wait(1).to({x:-198.5,y:688.95},0).wait(1).to({x:-222.7,y:688.85},0).wait(1).to({x:-246.9,y:688.7},0).wait(1).to({x:-271.1,y:688.25},0).to({_off:true},1).wait(19));

	// фон
	this.instance_10 = new lib._722e83a05c7e746687c5bcfffa42322f();
	this.instance_10.setTransform(-28,-27,1.5545,1.5545);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(138));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(525.8,309.8,1436.5,1147.1000000000001);
// library properties:
lib.properties = {
	id: '313613BF6FAC2049890842A3307A4C30',
	width: 1920,
	height: 1080,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/fairy_atlas_1.png", id:"fairy_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['313613BF6FAC2049890842A3307A4C30'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;