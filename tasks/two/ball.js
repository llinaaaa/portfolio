(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"ball_atlas_1", frames: [[0,0,1241,1547]]},
		{name:"ball_atlas_2", frames: [[0,0,1241,1547]]},
		{name:"ball_atlas_3", frames: [[1243,0,600,589],[1243,591,600,589],[1243,1182,600,589],[0,0,1241,1547]]},
		{name:"ball_atlas_4", frames: [[0,0,500,500]]}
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



(lib.мяч_1 = function() {
	this.initialize(ss["ball_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.мячpngкопия = function() {
	this.initialize(ss["ball_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.мячpngкопия2 = function() {
	this.initialize(ss["ball_atlas_3"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.подсолнух = function() {
	this.initialize(ss["ball_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.подсолнухpngкопия = function() {
	this.initialize(ss["ball_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.подсолнухpngкопия2 = function() {
	this.initialize(ss["ball_atlas_3"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.солнце = function() {
	this.initialize(ss["ball_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.фон = function() {
	this.initialize(img.фон);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,6325,3514);// helper functions:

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
	this.instance = new lib.солнце();
	this.instance.setTransform(0,0,0.6714,0.6714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ6, new cjs.Rectangle(0,0,335.7,335.7), null);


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
	this.instance = new lib.мячpngкопия2();
	this.instance.setTransform(0,0,0.3383,0.3383);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ5, new cjs.Rectangle(0,0,203,199.3), null);


(lib.Символ3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.мячpngкопия();
	this.instance.setTransform(0,0,0.3394,0.3394);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ3, new cjs.Rectangle(0,0,203.6,199.9), null);


(lib.Символ2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.мяч_1();
	this.instance.setTransform(0,0,0.329,0.329);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ2, new cjs.Rectangle(0,0,197.4,193.8), null);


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
	this.instance = new lib.солнце();
	this.instance.setTransform(0,0,0.2646,0.2646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ1, new cjs.Rectangle(0,0,132.3,132.3), null);


(lib.Анимация5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.подсолнух();
	this.instance.setTransform(-172.5,-215,0.278,0.278);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-172.5,-215,345,430.1);


(lib.Анимация3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.подсолнухpngкопия();
	this.instance.setTransform(-121.45,-151.4,0.1957,0.1957);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-121.4,-151.4,242.9,302.8);


(lib.Анимация1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.подсолнухpngкопия2();
	this.instance.setTransform(-186.2,-232.1,0.3001,0.3001);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.2,-232.1,372.4,464.2);


// stage content:
(lib.мяч = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_11
	this.instance = new lib.Символ5();
	this.instance.setTransform(1322.2,642.1,1,1,0,0,0,101.5,198.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(195).to({_off:false},0).wait(1).to({regY:99.6,y:544.8},0).wait(1).to({y:549},0).wait(1).to({y:556.05},0).wait(1).to({y:565.95},0).wait(1).to({x:1322.25,y:578.7},0).wait(1).to({y:594.2},0).wait(1).to({y:612.55},0).wait(1).to({y:633.75},0).wait(1).to({y:657.75},0).wait(1).to({x:1322.3,y:684.6},0).wait(1).to({y:714.25},0).wait(1).to({y:746.75},0).wait(1).to({y:782.05},0).wait(1).to({y:820.2},0).wait(1).to({x:1322.35,y:861.15},0).wait(1).to({scaleX:1.3016,scaleY:0.5884,y:945.55},0).wait(1).to({scaleX:1,scaleY:1,y:951.5},0).wait(1).to({y:891.5},0).wait(1).to({y:822.3},0).wait(1).to({x:1322.4,y:749.35},0).wait(1).to({y:672.65},0).wait(1).to({scaleX:1.2,scaleY:0.7355,y:799.1},0).wait(1).to({scaleX:1,scaleY:1,y:853.25},0).wait(1).to({y:913.45},0).wait(1).to({x:1322.45,y:953.55},0).wait(1).to({y:938.95},0).wait(1).to({scaleX:1.1,scaleY:0.8,y:958.75},0).wait(1).to({scaleX:1,scaleY:1,y:953.55},0).wait(1).to({y:913.45},0).wait(1).to({x:1388.8,y:853.25},0).wait(1).to({x:1455.15,y:773},0).wait(1).to({x:1521.5,y:672.65},0).wait(1).to({x:1587.85,y:727.35},0).wait(1).to({x:1654.2,y:763.8},0).wait(1).to({x:1720.55,y:782.05},0).wait(1).to({x:1786.9},0).wait(1).to({x:1853.25,y:763.8},0).wait(1).to({x:1919.6,y:727.35},0).wait(1).to({x:1985.95,y:672.65},0).wait(1).to({x:2052.3,y:698.95},0).wait(1).to({x:2118.65,y:712.1},0).wait(1).to({x:2185},0).wait(1).to({x:2251.35,y:698.95},0).wait(1).to({x:2317.7,y:672.65},0).wait(1));

	// Слой_10
	this.instance_1 = new lib.Символ3();
	this.instance_1.setTransform(388.8,781,1,1,0,0,0,101.8,100);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(124).to({_off:false},0).wait(1).to({regY:99.9,x:408,y:744.35},0).wait(1).to({x:428.35,y:708.35},0).wait(1).to({x:450.05,y:673.15},0).wait(1).to({x:473.45,y:639.1},0).wait(1).to({x:499.2,y:606.8},0).wait(1).to({x:528.35,y:577.55},0).wait(1).to({x:562.45,y:554.35},0).wait(1).to({x:602.3,y:545.2},0).wait(1).to({x:640.75,y:558.65},0).wait(1).to({x:670.25,y:587.35},0).wait(1).to({x:692.5,y:622.15},0).wait(1).to({x:710.2,y:659.45},0).wait(1).to({x:724.9,y:698.05},0).wait(1).to({x:737.45,y:737.45},0).wait(1).to({x:748.4,y:777.25},0).wait(1).to({x:758.1,y:817.45},0).wait(1).to({x:766.8,y:857.9},0).wait(1).to({x:774.65,y:898.45},0).wait(1).to({x:781.8,y:939.15},0).wait(1).to({x:788.35,y:980},0).wait(1).to({x:803.35,y:945.6},0).wait(1).to({x:819.3,y:911.65},0).wait(1).to({x:833.4,y:876.85},0).wait(1).to({x:846.05,y:841.55},0).wait(1).to({x:858.05,y:805.95},0).wait(1).to({x:869.3,y:770.15},0).wait(1).to({x:879.8,y:734.1},0).wait(1).to({x:889.35,y:697.85},0).wait(1).to({x:898.4,y:661.4},0).wait(1).to({x:914.4,y:627.55},0).wait(1).to({x:941.15,y:602.1},0).wait(1).to({x:972.25,y:617.2},0).wait(1).to({x:987.95,y:651.2},0).wait(1).to({x:999.7,y:686.8},0).wait(1).to({x:1009.95,y:722.9},0).wait(1).to({x:1019.3,y:759.3},0).wait(1).to({x:1028,y:795.8},0).wait(1).to({x:1036.15,y:832.4},0).wait(1).to({x:1043.85,y:869.15},0).wait(1).to({x:1051.1,y:906},0).wait(1).to({x:1057.85,y:942.9},0).wait(1).to({x:1063.85,y:980},0).wait(1).to({x:1077.2,y:946.5},0).wait(1).to({x:1091.45,y:913.3},0).wait(1).to({x:1105.05,y:879.95},0).wait(1).to({x:1117.75,y:846.15},0).wait(1).to({x:1129.9,y:812.2},0).wait(1).to({x:1141.5,y:778},0).wait(1).to({x:1152.45,y:743.7},0).wait(1).to({x:1162.5,y:709},0).wait(1).to({x:1178.75,y:676.95},0).wait(1).to({x:1206.05,y:654.3},0).wait(1).to({x:1236.8,y:667.9},0).wait(1).to({x:1253.05,y:700.05},0).wait(1).to({x:1265,y:734.05},0).wait(1).to({x:1275.35,y:768.65},0).wait(1).to({x:1284.65,y:803.45},0).wait(1).to({x:1293.25,y:838.5},0).wait(1).to({x:1301.3,y:873.7},0).wait(1).to({x:1308.8,y:909},0).wait(1).to({x:1315.75,y:944.4},0).wait(1).to({x:1321.85,y:980},0).wait(1).to({x:1320.25,y:933.45},0).wait(1).to({x:1319,y:886.9},0).wait(1).to({x:1318.2,y:840.35},0).wait(1).to({x:1321.85,y:812.6},0).wait(1).to({x:1320.2,y:738},0).wait(1).to({x:1318.95,y:663.25},0).wait(1).to({x:1318.2,y:588.6},0).wait(1).to({x:1321.85,y:527.05},0).to({_off:true},1).wait(45));

	// мяч
	this.instance_2 = new lib.Символ2();
	this.instance_2.setTransform(-2050.6,-786.35,1,1,0,0,0,96.5,187.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(94).to({_off:false},0).wait(10).to({x:40.55,y:-125.65},0).wait(1).to({regX:98.7,regY:96.9,x:110.3,y:-213.9},0).wait(1).to({x:177.6,y:-206.75},0).wait(1).to({x:243.95,y:-193.75},0).wait(1).to({x:308.6,y:-173.75},0).wait(1).to({x:370.25,y:-145.75},0).wait(1).to({x:427,y:-109.05},0).wait(1).to({x:477,y:-63.6},0).wait(1).to({x:518.8,y:-10.45},0).wait(1).to({x:551.75,y:48.6},0).wait(1).to({x:576.1,y:111.65},0).wait(1).to({x:592.95,y:177.25},0).wait(1).to({x:582.9,y:258.55},0).wait(1).to({x:524.35,y:317.45},0).wait(1).to({x:464.35,y:375.8},0).wait(1).to({x:420.65,y:445.5},0).wait(1).to({x:408.35,y:528.25},0).wait(1).to({x:397.75,y:611.3},0).wait(1).to({x:388.65,y:694.5},0).wait(1).to({x:385.6,y:778.05},0).wait(1).to({_off:true},1).wait(115));

	// Слой_15
	this.instance_3 = new lib.Анимация1("synched",0);
	this.instance_3.setTransform(1316.55,865.2,0.9999,0.9999,-0.9417);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(177).to({_off:false},0).wait(1).to({scaleX:1,scaleY:0.8854,rotation:-0.9433,x:1316.9833,y:891.7722},0).wait(1).to({scaleY:0.7709,x:1317.4167,y:918.3444},0).wait(1).to({scaleY:0.6564,x:1317.85,y:944.9167},0).wait(1).to({scaleY:0.5419,x:1318.2833,y:971.4889},0).wait(1).to({scaleY:0.4274,x:1318.7167,y:998.0611},0).wait(1).to({scaleY:0.3129,x:1319.15,y:1024.6333},0).wait(1).to({scaleY:0.1983,x:1319.5833,y:1051.2056},0).wait(1).to({scaleY:0.0838,x:1320.0167,y:1077.7778},0).wait(1).to({scaleY:0.0307,rotation:0,skewX:179.0567,skewY:-0.9433,x:1320.45,y:1104.35},0).to({_off:true},1).wait(53));

	// цветок_3
	this.instance_4 = new lib.Анимация1("synched",0);
	this.instance_4.setTransform(1324.2,1288.1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(16).to({_off:false},0).to({x:1317.4,y:869.5},42).to({rotation:-4.2467,x:1316,y:850.4},11).to({regX:0.1,regY:0.1,rotation:4.2117,x:1317.45,y:888.45},10).to({regX:0.2,rotation:-0.9452,x:1316.5,y:865.2},10).to({_off:true},88).wait(63));

	// Слой_16
	this.instance_5 = new lib.Анимация3("synched",0);
	this.instance_5.setTransform(1063.25,968.7,0.9999,0.9999,-0.9417);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(161).to({_off:false},0).wait(1).to({scaleY:0.8157,rotation:-0.9433,x:1063.71,y:996.6},0).wait(1).to({scaleY:0.6314,x:1064.17,y:1024.5},0).wait(1).to({scaleY:0.4471,x:1064.63,y:1052.4},0).wait(1).to({scaleY:0.2628,x:1065.09,y:1080.3},0).wait(1).to({scaleY:0.0786,x:1065.55,y:1108.2},0).to({_off:true},1).wait(73));

	// цветок_2
	this.instance_6 = new lib.Анимация3("synched",0);
	this.instance_6.setTransform(1062.45,1368.4);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(16).to({_off:false},0).to({y:968.85},42).to({rotation:-4.2467,x:1069.1,y:968.35},11).to({rotation:4.2117,x:1055.8,y:968.7},10).to({regX:0.2,regY:0.1,rotation:-0.9452,x:1063.25,y:968.75},10).to({_off:true},72).wait(79));

	// Слой_13
	this.instance_7 = new lib.Анимация5("synched",0);
	this.instance_7.setTransform(786.25,909.7,0.9999,0.9999,-0.9417);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(137).to({_off:false},0).wait(1).to({scaleY:0.8687,rotation:-0.9433,x:786.7143,y:937.9286},0).wait(1).to({scaleY:0.7375,x:787.1786,y:966.1571},0).wait(1).to({scaleY:0.6063,x:787.6429,y:994.3857},0).wait(1).to({scaleY:0.4751,x:788.1071,y:1022.6143},0).wait(1).to({scaleY:0.3439,x:788.5714,y:1050.8429},0).wait(1).to({scaleY:0.2127,x:789.0357,y:1079.0714},0).wait(1).to({scaleY:0.0815,x:789.5,y:1107.3},0).wait(1).to({x:794.377,y:1109.9584},0).wait(1).to({x:799.2539,y:1112.6169},0).wait(1).to({x:804.1309,y:1115.2753},0).wait(1).to({x:809.0079,y:1117.9337},0).wait(1).to({x:813.8848,y:1120.5921},0).wait(1).to({x:818.7618,y:1123.2506},0).wait(1).to({x:823.6388,y:1125.909},0).wait(1).to({x:828.5157,y:1128.5674},0).wait(1).to({x:833.3927,y:1131.2258},0).wait(1).to({x:838.2697,y:1133.8843},0).wait(1).to({x:843.1466,y:1136.5427},0).wait(1).to({x:848.0236,y:1139.2011},0).wait(1).to({x:852.9006,y:1141.8596},0).wait(1).to({x:857.7775,y:1144.518},0).wait(1).to({x:862.6545,y:1147.1764},0).wait(1).to({x:867.5315,y:1149.8348},0).wait(1).to({x:872.4084,y:1152.4933},0).wait(1).to({x:877.2854,y:1155.1517},0).wait(1).to({x:882.1624,y:1157.8101},0).wait(1).to({x:887.0393,y:1160.4685},0).wait(1).to({x:891.9163,y:1163.127},0).wait(1).to({x:896.7933,y:1165.7854},0).wait(1).to({x:901.6702,y:1168.4438},0).wait(1).to({x:906.5472,y:1171.1022},0).wait(1).to({x:911.4242,y:1173.7607},0).wait(1).to({x:916.3011,y:1176.4191},0).wait(1).to({x:921.1781,y:1179.0775},0).wait(1).to({x:926.0551,y:1181.736},0).wait(1).to({x:930.932,y:1184.3944},0).wait(1).to({x:935.809,y:1187.0528},0).wait(1).to({x:940.686,y:1189.7112},0).wait(1).to({x:945.5629,y:1192.3697},0).wait(1).to({x:950.4399,y:1195.0281},0).wait(1).to({x:955.3169,y:1197.6865},0).wait(1).to({x:960.1938,y:1200.3449},0).wait(1).to({x:965.0708,y:1203.0034},0).wait(1).to({x:969.9478,y:1205.6618},0).wait(1).to({x:974.8247,y:1208.3202},0).wait(1).to({x:979.7017,y:1210.9787},0).wait(1).to({x:984.5787,y:1213.6371},0).wait(1).to({x:989.4556,y:1216.2955},0).wait(1).to({x:994.3326,y:1218.9539},0).wait(1).to({x:999.2096,y:1221.6124},0).wait(1).to({x:1004.0865,y:1224.2708},0).wait(1).to({x:1008.9635,y:1226.9292},0).wait(1).to({x:1013.8404,y:1229.5876},0).wait(1).to({x:1018.7174,y:1232.2461},0).wait(1).to({x:1023.5944,y:1234.9045},0).wait(1).to({x:1028.4713,y:1237.5629},0).wait(1).to({x:1033.3483,y:1240.2213},0).wait(1).to({x:1038.2253,y:1242.8798},0).wait(1).to({x:1043.1022,y:1245.5382},0).wait(1).to({x:1047.9792,y:1248.1966},0).wait(1).to({x:1052.8562,y:1250.8551},0).wait(1).to({x:1057.7331,y:1253.5135},0).wait(1).to({x:1062.6101,y:1256.1719},0).wait(1).to({x:1067.4871,y:1258.8303},0).wait(1).to({x:1072.364,y:1261.4888},0).wait(1).to({x:1077.241,y:1264.1472},0).wait(1).to({x:1082.118,y:1266.8056},0).wait(1).to({x:1086.9949,y:1269.464},0).wait(1).to({x:1091.8719,y:1272.1225},0).wait(1).to({x:1096.7489,y:1274.7809},0).wait(1).to({x:1101.6258,y:1277.4393},0).wait(1).to({x:1106.5028,y:1280.0978},0).wait(1).to({x:1111.3798,y:1282.7562},0).wait(1).to({x:1116.2567,y:1285.4146},0).wait(1).to({x:1121.1337,y:1288.073},0).wait(1).to({x:1126.0107,y:1290.7315},0).wait(1).to({x:1130.8876,y:1293.3899},0).wait(1).to({x:1135.7646,y:1296.0483},0).wait(1).to({x:1140.6416,y:1298.7067},0).wait(1).to({x:1145.5185,y:1301.3652},0).wait(1).to({x:1150.3955,y:1304.0236},0).wait(1).to({x:1155.2725,y:1306.682},0).wait(1).to({x:1160.1494,y:1309.3404},0).wait(1).to({x:1165.0264,y:1311.9989},0).wait(1).to({x:1169.9034,y:1314.6573},0).wait(1).to({x:1174.7803,y:1317.3157},0).wait(1).to({x:1179.6573,y:1319.9742},0).wait(1).to({x:1184.5343,y:1322.6326},0).wait(1).to({x:1189.4112,y:1325.291},0).wait(1).to({x:1194.2882,y:1327.9494},0).wait(1).to({x:1199.1652,y:1330.6079},0).wait(1).to({x:1204.0421,y:1333.2663},0).wait(1).to({x:1208.9191,y:1335.9247},0).wait(1).to({x:1213.7961,y:1338.5831},0).wait(1).to({x:1218.673,y:1341.2416},0).wait(1).to({x:1223.55,y:1343.9},0).to({_off:true},1).wait(6));

	// цветок_1
	this.instance_8 = new lib.Анимация5("synched",0);
	this.instance_8.setTransform(786.5,1316);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(16).to({_off:false},0).to({y:905.2},42).to({rotation:-4.2467,x:789.2,y:925.3},11).to({rotation:4.2117,x:785.3,y:884.95},10).to({regX:0.2,regY:0.2,rotation:-0.9452,x:786.25,y:909.7},10).to({_off:true},48).wait(103));

	// солнце
	this.instance_9 = new lib.Символ1();
	this.instance_9.setTransform(-206.5,867.85,1,1,0,0,0,66.2,66.2);

	this.instance_10 = new lib.солнце();
	this.instance_10.setTransform(1502,0,0.6714,0.6714);

	this.instance_11 = new lib.Символ6();
	this.instance_11.setTransform(1669.8,167.8,1,1,0,0,0,167.8,167.8);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9}]}).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10,p:{x:1502,y:0}}]},1).to({state:[{t:this.instance_11}]},165).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_10,p:{x:2040,y:149}}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({regX:66.1,regY:66.1,scaleX:1.026,scaleY:1.026,x:-152.8,y:824.4},0).wait(1).to({scaleX:1.052,scaleY:1.052,x:-105.85,y:787.55},0).wait(1).to({scaleX:1.078,scaleY:1.078,x:-63.35,y:754.75},0).wait(1).to({scaleX:1.104,scaleY:1.104,x:-23.8,y:724.95},0).wait(1).to({scaleX:1.1301,scaleY:1.1301,x:13.4,y:697.35},0).wait(1).to({scaleX:1.1561,scaleY:1.1561,x:48.8,y:671.55},0).wait(1).to({scaleX:1.1821,scaleY:1.1821,x:82.8,y:647.3},0).wait(1).to({scaleX:1.2081,scaleY:1.2081,x:115.6,y:624.25},0).wait(1).to({scaleX:1.2341,scaleY:1.2341,x:147.45,y:602.3},0).wait(1).to({scaleX:1.2601,scaleY:1.2601,x:178.5,y:581.35},0).wait(1).to({scaleX:1.2861,scaleY:1.2861,x:208.8,y:561.2},0).wait(1).to({scaleX:1.3121,scaleY:1.3121,x:238.55,y:541.9},0).wait(1).to({scaleX:1.3382,scaleY:1.3382,x:267.75,y:523.25},0).wait(1).to({scaleX:1.3642,scaleY:1.3642,x:296.45,y:505.2},0).wait(1).to({scaleX:1.3902,scaleY:1.3902,x:324.85,y:487.8},0).wait(1).to({scaleX:1.4162,scaleY:1.4162,x:352.8,y:470.95},0).wait(1).to({scaleX:1.4422,scaleY:1.4422,x:380.55,y:454.6},0).wait(1).to({scaleX:1.4682,scaleY:1.4682,x:407.95,y:438.75},0).wait(1).to({scaleX:1.4942,scaleY:1.4942,x:435.1,y:423.3},0).wait(1).to({scaleX:1.5202,scaleY:1.5202,x:462.15,y:408.4},0).wait(1).to({scaleX:1.5463,scaleY:1.5463,x:489,y:393.85},0).wait(1).to({scaleX:1.5723,scaleY:1.5723,x:515.75,y:379.75},0).wait(1).to({scaleX:1.5983,scaleY:1.5983,x:542.3,y:365.95},0).wait(1).to({scaleX:1.6243,scaleY:1.6243,x:568.8,y:352.55},0).wait(1).to({scaleX:1.6503,scaleY:1.6503,x:595.3,y:339.6},0).wait(1).to({scaleX:1.6763,scaleY:1.6763,x:621.7,y:326.95},0).wait(1).to({scaleX:1.7023,scaleY:1.7023,x:648.05,y:314.65},0).wait(1).to({scaleX:1.7283,scaleY:1.7283,x:674.5,y:302.7},0).wait(1).to({scaleX:1.7544,scaleY:1.7544,x:700.9,y:291.1},0).wait(1).to({scaleX:1.7804,scaleY:1.7804,x:727.4,y:279.85},0).wait(1).to({scaleX:1.8064,scaleY:1.8064,x:753.9,y:268.9},0).wait(1).to({scaleX:1.8324,scaleY:1.8324,x:780.55,y:258.3},0).wait(1).to({scaleX:1.8584,scaleY:1.8584,x:807.3,y:248.1},0).wait(1).to({scaleX:1.8844,scaleY:1.8844,x:834.15,y:238.15},0).wait(1).to({scaleX:1.9104,scaleY:1.9104,x:861.2,y:228.6},0).wait(1).to({scaleX:1.9364,scaleY:1.9364,x:888.4,y:219.35},0).wait(1).to({scaleX:1.9624,scaleY:1.9624,x:915.8,y:210.5},0).wait(1).to({scaleX:1.9885,scaleY:1.9885,x:943.5,y:202},0).wait(1).to({scaleX:2.0145,scaleY:2.0145,x:971.4,y:193.85},0).wait(1).to({scaleX:2.0405,scaleY:2.0405,x:999.65,y:186.1},0).wait(1).to({scaleX:2.0665,scaleY:2.0665,x:1028.25,y:178.75},0).wait(1).to({scaleX:2.0925,scaleY:2.0925,x:1057.15,y:171.8},0).wait(1).to({scaleX:2.1185,scaleY:2.1185,x:1086.6,y:165.3},0).wait(1).to({scaleX:2.1445,scaleY:2.1445,x:1116.45,y:159.25},0).wait(1).to({scaleX:2.1705,scaleY:2.1705,x:1146.85,y:153.65},0).wait(1).to({scaleX:2.1966,scaleY:2.1966,x:1177.9,y:148.6},0).wait(1).to({scaleX:2.2226,scaleY:2.2226,x:1209.6,y:144.15},0).wait(1).to({scaleX:2.2486,scaleY:2.2486,x:1242.15,y:140.3},0).wait(1).to({scaleX:2.2746,scaleY:2.2746,x:1275.6,y:137.1},0).wait(1).to({scaleX:2.3006,scaleY:2.3006,x:1310.05,y:134.6},0).wait(1).to({scaleX:2.3266,scaleY:2.3266,x:1345.8,y:133},0).wait(1).to({scaleX:2.3526,scaleY:2.3526,x:1383,y:132.35},0).wait(1).to({scaleX:2.3786,scaleY:2.3786,x:1422,y:132.85},0).wait(1).to({scaleX:2.4047,scaleY:2.4047,x:1463.2,y:134.65},0).wait(1).to({scaleX:2.4307,scaleY:2.4307,x:1507.15,y:138.1},0).wait(1).to({scaleX:2.4567,scaleY:2.4567,x:1554.95,y:143.8},0).wait(1).to({scaleX:2.4827,scaleY:2.4827,x:1608,y:152.5},0).wait(1).to({scaleX:2.5087,scaleY:2.5087,x:1669.4,y:165.8},0).to({_off:true},1).wait(181));
	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(224).to({_off:false},0).wait(1).to({regX:167.9,regY:167.9,x:1718.1,y:194.15},0).wait(1).to({x:1766.35,y:220.45},0).wait(1).to({x:1814.55,y:246.75},0).wait(1).to({x:1862.8,y:273.05},0).wait(1).to({x:1911,y:299.3},0).wait(1).to({x:1959.25,y:325.6},0).wait(1).to({x:2007.45,y:351.9},0).wait(1).to({x:2055.7,y:378.2},0).wait(1).to({x:2103.95,y:404.5},0).wait(5).to({_off:true},1).wait(1));

	// фон
	this.instance_12 = new lib.фон();
	this.instance_12.setTransform(-3,-3,0.304,0.3109);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(240));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1187.1,-433.8,3606.2999999999997,1964.8999999999999);
// library properties:
lib.properties = {
	id: '78C5C70ABF8A604E9EB4497C28ECCA7F',
	width: 1920,
	height: 1080,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/фон_.jpg", id:"фон"},
		{src:"images/ball_atlas_1.png", id:"ball_atlas_1"},
		{src:"images/ball_atlas_2.png", id:"ball_atlas_2"},
		{src:"images/ball_atlas_3.png", id:"ball_atlas_3"},
		{src:"images/ball_atlas_4.png", id:"ball_atlas_4"}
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
an.compositions['78C5C70ABF8A604E9EB4497C28ECCA7F'] = {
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