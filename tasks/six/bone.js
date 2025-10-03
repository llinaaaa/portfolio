(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"bone_atlas_1", frames: [[0,0,1214,833],[1216,0,541,1429]]},
		{name:"bone_atlas_2", frames: [[307,1416,60,70],[307,1315,169,99],[506,0,374,1433],[0,0,504,1313],[0,1315,305,436]]}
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



(lib.CachedBmp_6 = function() {
	this.initialize(ss["bone_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["bone_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ногапрямаяpngкопия2 = function() {
	this.initialize(ss["bone_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ногаpngкопия2 = function() {
	this.initialize(ss["bone_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.носpngкопия2 = function() {
	this.initialize(ss["bone_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.телоpngкопия2 = function() {
	this.initialize(ss["bone_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.шеяpngкопия2 = function() {
	this.initialize(ss["bone_atlas_1"]);
	this.gotoAndStop(1);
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


(lib.Символ37 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.носpngкопия2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ37, new cjs.Rectangle(0,0,305,436), null);


(lib.Символ36 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.шеяpngкопия2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ36, new cjs.Rectangle(0,0,541,1429), null);


(lib.Символ35 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.телоpngкопия2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Символ35, new cjs.Rectangle(0,0,1214,833), null);


// stage content:
(lib.Безымянный1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_40
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF7BAC").s().p("AgmEbIAAo1IBNAAIAAI1g");
	this.shape.setTransform(394.35,350.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF7BAC").s().p("AgmkaIBNAAIAAISIhNAjg");
	this.shape_1.setTransform(394.35,350.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF7BAC").s().p("AgmEJIAAoRIBNAAIAAIRg");
	this.shape_2.setTransform(394.35,348.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},47).to({state:[{t:this.shape_2}]},1).wait(42));

	// Каркас_49
	this.ikNode_116 = new lib.Символ35();
	this.ikNode_116.name = "ikNode_116";
	this.ikNode_116.setTransform(318,341.25,0.2023,0.2023,0,0,0,800.6,525.1);

	this.ikNode_117 = new lib.Символ36();
	this.ikNode_117.name = "ikNode_117";
	this.ikNode_117.setTransform(419.95,267.35,0.224,0.224,0,0,0,361.4,823);

	this.ikNode_119 = new lib.Символ37();
	this.ikNode_119.name = "ikNode_119";
	this.ikNode_119.setTransform(444.7,155.6,0.2275,0.2275,0,0,0,152.5,218);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:0,x:444.7,y:155.6}},{t:this.ikNode_117,p:{regX:361.4,rotation:0,x:419.95,y:267.35,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:0,x:318,y:341.25}}]}).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.2,rotation:0.1307,x:445.05,y:155.9}},{t:this.ikNode_117,p:{regX:361.5,rotation:0.1288,x:420.05,y:267.5,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:0.0908,x:317.95,y:341.2}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:0.269,x:445.4,y:156.05}},{t:this.ikNode_117,p:{regX:361.6,rotation:0.2694,x:420.3,y:267.75,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:0.1902,x:317.9,y:341.2}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:0.4074,x:445.85,y:156.3}},{t:this.ikNode_117,p:{regX:361.5,rotation:0.406,x:420.35,y:267.8,regY:822.9}},{t:this.ikNode_116,p:{regX:800.6,regY:525.4,rotation:0.2939,x:317.9,y:341.3}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.2,rotation:0.5457,x:446.3,y:156.6}},{t:this.ikNode_117,p:{regX:361.5,rotation:0.5465,x:420.5,y:268,regY:822.9}},{t:this.ikNode_116,p:{regX:800.5,regY:525.2,rotation:0.3933,x:317.9,y:341.2}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:0.6841,x:446.65,y:156.75}},{t:this.ikNode_117,p:{regX:361.6,rotation:0.6871,x:420.6,y:268.15,regY:822.9}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:0.4927,x:317.9,y:341.2}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:0.8263,x:447.05,y:157}},{t:this.ikNode_117,p:{regX:361.5,rotation:0.8237,x:420.7,y:268.35,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:0.5964,x:317.9,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:0.9647,x:447.4,y:157.35}},{t:this.ikNode_117,p:{regX:361.5,rotation:0.9643,x:420.8,y:268.6,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525,rotation:0.6958,x:317.9,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218,rotation:1.103,x:447.85,y:157.5}},{t:this.ikNode_117,p:{regX:361.6,rotation:1.1048,x:420.95,y:268.75,regY:823}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:0.7952,x:318,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.2414,x:448.3,y:157.75}},{t:this.ikNode_117,p:{regX:361.5,rotation:1.2415,x:421.05,y:268.95,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:0.899,x:317.95,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.2,rotation:1.3798,x:448.6,y:158.05}},{t:this.ikNode_117,p:{regX:361.6,rotation:1.382,x:421.25,y:269.05,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525,rotation:0.9984,x:317.9,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218,rotation:1.5221,x:449.05,y:158.2}},{t:this.ikNode_117,p:{regX:361.3,rotation:1.5187,x:421.25,y:269.25,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525,rotation:1.0978,x:317.9,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:1.6605,x:449.35,y:158.5}},{t:this.ikNode_117,p:{regX:361.4,rotation:1.6593,x:421.45,y:269.45,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.2016,x:317.9,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:1.7989,x:449.75,y:158.75}},{t:this.ikNode_117,p:{regX:361.4,rotation:1.7999,x:421.55,y:269.65,regY:823.1}},{t:this.ikNode_116,p:{regX:800.9,regY:525.2,rotation:1.301,x:317.9,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:217.8,rotation:1.9373,x:450.2,y:158.9}},{t:this.ikNode_117,p:{regX:361.4,rotation:1.9405,x:421.7,y:269.8,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.4004,x:317.85,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218,rotation:2.0797,x:450.55,y:159.2}},{t:this.ikNode_117,p:{regX:361.4,rotation:2.0772,x:421.8,y:270,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.5041,x:317.85,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:2.2181,x:450.95,y:159.5}},{t:this.ikNode_117,p:{regX:361.4,rotation:2.2179,x:421.9,y:270.2,regY:823.2}},{t:this.ikNode_116,p:{regX:800.8,regY:525.3,rotation:1.6036,x:317.9,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218.1,rotation:2.3565,x:451.3,y:159.75}},{t:this.ikNode_117,p:{regX:361.7,rotation:2.3546,x:422.15,y:270.35,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:1.7031,x:317.9,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:2.4951,x:451.75,y:160}},{t:this.ikNode_117,p:{regX:361.2,rotation:2.4953,x:422.1,y:270.5,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:1.8068,x:317.85,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218.1,rotation:2.6334,x:452.1,y:160.25}},{t:this.ikNode_117,p:{regX:361.3,rotation:2.6359,x:422.3,y:270.7,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.1,rotation:1.9063,x:317.85,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:2.772,x:452.5,y:160.6}},{t:this.ikNode_117,p:{regX:361.5,rotation:2.7727,x:422.4,y:270.85,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525,rotation:2.0058,x:317.85,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:2.9144,x:452.95,y:160.75}},{t:this.ikNode_117,p:{regX:361.6,rotation:2.9135,x:422.55,y:271.05,regY:823.1}},{t:this.ikNode_116,p:{regX:800.7,regY:525,rotation:2.1096,x:317.85,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:3.053,x:453.3,y:161.05}},{t:this.ikNode_117,p:{regX:361.6,rotation:3.0503,x:422.65,y:271.2,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:2.2091,x:317.85,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.2,rotation:3.1916,x:453.7,y:161.3}},{t:this.ikNode_117,p:{regX:361.4,rotation:3.1911,x:422.75,y:271.45,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525,rotation:2.3084,x:317.9,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:217.9,rotation:3.3301,x:454.05,y:161.5}},{t:this.ikNode_117,p:{regX:361.4,rotation:3.3318,x:422.9,y:271.6,regY:823}},{t:this.ikNode_116,p:{regX:800.9,regY:525.1,rotation:2.4122,x:317.9,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218,rotation:3.4687,x:454.5,y:161.8}},{t:this.ikNode_117,p:{regX:361.4,rotation:3.4687,x:423.05,y:271.8,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.2,rotation:2.5117,x:317.8,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:3.6073,x:454.85,y:162.05}},{t:this.ikNode_117,p:{regX:361.5,rotation:3.6095,x:423.2,y:271.95,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.4,rotation:2.6112,x:317.8,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218,rotation:3.7461,x:455.2,y:162.3}},{t:this.ikNode_117,p:{regX:361.6,rotation:3.7502,x:423.3,y:272.25,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525,rotation:2.7152,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:3.8885,x:455.6,y:162.6}},{t:this.ikNode_117,p:{regX:361.4,rotation:3.8873,x:423.35,y:272.35,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:2.8147,x:317.8,y:341.15}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218.2,rotation:4.0273,x:455.95,y:162.85}},{t:this.ikNode_117,p:{regX:361.4,rotation:4.028,x:423.45,y:272.5,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:2.9185,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:217.9,rotation:3.5035,x:454.45,y:161.7}},{t:this.ikNode_117,p:{regX:361.6,rotation:3.5038,x:423.1,y:271.8,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:2.5074,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:2.9837,x:453,y:160.75}},{t:this.ikNode_117,p:{regX:361.4,rotation:2.9839,x:422.45,y:270.95,regY:822.9}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:2.1009,x:317.8,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218.1,rotation:2.4603,x:451.4,y:159.75}},{t:this.ikNode_117,p:{regX:361.7,rotation:2.4639,x:422,y:270.25,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:1.69,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218.1,rotation:1.9412,x:449.95,y:158.7}},{t:this.ikNode_117,p:{regX:361.4,rotation:1.9405,x:421.5,y:269.5,regY:823}},{t:this.ikNode_116,p:{regX:800.9,regY:525,rotation:1.2794,x:317.85,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:1.4221,x:448.45,y:157.7}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.4211,x:421.05,y:268.75,regY:822.9}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:0.873,x:317.85,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:0.8994,x:446.9,y:156.75}},{t:this.ikNode_117,p:{regX:361.4,rotation:0.8979,x:420.45,y:268,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.2,rotation:0.4624,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:0.3766,x:445.4,y:155.9}},{t:this.ikNode_117,p:{regX:361.6,rotation:0.3787,x:420,y:267.3,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.2,rotation:0.0519,x:317.75,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:-0.123,x:443.85,y:154.85}},{t:this.ikNode_117,p:{regX:361.4,rotation:-0.1249,x:419.35,y:266.55,regY:822.9}},{t:this.ikNode_116,p:{regX:800.5,regY:525.2,rotation:-0.3328,x:317.75,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:-0.6457,x:442.3,y:153.8}},{t:this.ikNode_117,p:{regX:361.4,rotation:-0.6441,x:418.8,y:265.8,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:-0.7434,x:317.8,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:-1.1646,x:440.75,y:152.95}},{t:this.ikNode_117,p:{regX:361.5,rotation:-1.1673,x:418.3,y:265.1,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:-1.1497,x:317.8,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.2,rotation:-1.6874,x:439.2,y:152}},{t:this.ikNode_117,p:{regX:361.5,rotation:-1.6866,x:417.75,y:264.4,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:-1.5604,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218,rotation:-2.2104,x:437.6,y:151.05}},{t:this.ikNode_117,p:{regX:361.4,rotation:-2.2101,x:417.2,y:263.7,regY:823.2}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:-1.9712,x:317.75,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:-2.7298,x:436,y:150.2}},{t:this.ikNode_117,p:{regX:361.5,rotation:-2.7297,x:416.6,y:262.95,regY:823}},{t:this.ikNode_116,p:{regX:800.8,regY:525.3,rotation:-2.3777,x:317.8,y:341.1}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:-3.2493,x:434.45,y:149.4}},{t:this.ikNode_117,p:{regX:361.4,rotation:-3.2496,x:416.05,y:262.25,regY:823.1}},{t:this.ikNode_116,p:{regX:800.7,regY:525,rotation:-2.7886,x:317.75,y:340.95}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218,rotation:-3.7729,x:432.75,y:148.45}},{t:this.ikNode_117,p:{regX:361.2,rotation:-3.7699,x:415.4,y:261.65,regY:823.1}},{t:this.ikNode_116,p:{regX:800.7,regY:525,rotation:-3.1954,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:-4.2932,x:431.25,y:147.55}},{t:this.ikNode_117,p:{regX:361.4,rotation:-4.2942,x:414.9,y:260.9,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:-3.6068,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218.2,rotation:-4.8138,x:429.55,y:146.75}},{t:this.ikNode_117,p:{regX:361.3,rotation:-4.8152,x:414.3,y:260.1,regY:822.9}},{t:this.ikNode_116,p:{regX:800.9,regY:525,rotation:-4.0139,x:317.8,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218,rotation:-5.3343,x:428.05,y:145.9}},{t:this.ikNode_117,p:{regX:361.5,rotation:-5.3361,x:413.8,y:259.45,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:-4.4212,x:317.8,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218.1,rotation:-5.8559,x:426.4,y:145.1}},{t:this.ikNode_117,p:{regX:361.3,rotation:-5.8582,x:413.15,y:258.75,regY:823.1}},{t:this.ikNode_116,p:{regX:800.7,regY:525.1,rotation:-4.8333,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:-6.3775,x:424.8,y:144.3}},{t:this.ikNode_117,p:{regX:361.4,rotation:-6.3764,x:412.6,y:258.1,regY:823.1}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:-5.241,x:317.75,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.2,rotation:-5.9909,x:426.1,y:145}},{t:this.ikNode_117,p:{regX:361.4,rotation:-5.9914,x:413.1,y:258.6,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.2,rotation:-4.8939,x:317.7,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218,rotation:-5.6047,x:427.35,y:145.6}},{t:this.ikNode_117,p:{regX:361.4,rotation:-5.603,x:413.6,y:259.25,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:-4.5472,x:317.7,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:-5.2188,x:428.55,y:146.3}},{t:this.ikNode_117,p:{regX:361.4,rotation:-5.2188,x:414.05,y:259.8,regY:823.1}},{t:this.ikNode_116,p:{regX:800.9,regY:525.2,rotation:-4.2002,x:317.75,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:-4.8291,x:429.85,y:147.05}},{t:this.ikNode_117,p:{regX:361.3,rotation:-4.8307,x:414.5,y:260.4,regY:823}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:-3.8537,x:317.75,y:340.95}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218,rotation:-4.4435,x:431.1,y:147.65}},{t:this.ikNode_117,p:{regX:361.5,rotation:-4.443,x:415,y:260.95,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.3,rotation:-3.5073,x:317.7,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:-4.058,x:432.3,y:148.4}},{t:this.ikNode_117,p:{regX:361.5,rotation:-4.0553,x:415.5,y:261.55,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525,rotation:-3.1609,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218.1,rotation:-3.6689,x:433.45,y:149.1}},{t:this.ikNode_117,p:{regX:361.6,rotation:-3.6681,x:416.05,y:262.1,regY:823}},{t:this.ikNode_116,p:{regX:800.5,regY:525.1,rotation:-2.8147,x:317.7,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:217.9,rotation:-3.2839,x:434.85,y:149.8}},{t:this.ikNode_117,p:{regX:361.4,rotation:-3.281,x:416.45,y:262.7,regY:822.9}},{t:this.ikNode_116,p:{regX:800.7,regY:525.1,rotation:-2.4685,x:317.7,y:340.95}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:-2.8952,x:436.05,y:150.55}},{t:this.ikNode_117,p:{regX:361.4,rotation:-2.894,x:417,y:263.35,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:-2.1225,x:317.75,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.3,regY:218.1,rotation:-2.5104,x:437.2,y:151.35}},{t:this.ikNode_117,p:{regX:361.3,rotation:-2.507,x:417.4,y:263.95,regY:823}},{t:this.ikNode_116,p:{regX:800.8,regY:525.4,rotation:-1.7765,x:317.7,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:217.9,rotation:-2.1219,x:438.5,y:151.95}},{t:this.ikNode_117,p:{regX:361.4,rotation:-2.1202,x:417.85,y:264.55,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:-1.4307,x:317.7,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.4,regY:218.2,rotation:-1.7336,x:439.65,y:152.8}},{t:this.ikNode_117,p:{regX:361.5,rotation:-1.7335,x:418.3,y:265.15,regY:823.1}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:-1.0848,x:317.7,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:-1.3491,x:440.9,y:153.55}},{t:this.ikNode_117,p:{regX:361.7,rotation:-1.3469,x:418.8,y:265.75,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:524.9,rotation:-0.7347,x:317.65,y:340.95}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218,rotation:-0.9609,x:442.2,y:154.25}},{t:this.ikNode_117,p:{regX:361.6,rotation:-0.9604,x:419.25,y:266.35,regY:823.1}},{t:this.ikNode_116,p:{regX:800.5,regY:525.2,rotation:-0.389,x:317.65,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218.1,rotation:-0.5726,x:443.35,y:155.05}},{t:this.ikNode_117,p:{regX:361.5,rotation:-0.5738,x:419.7,y:266.95,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.4,rotation:-0.0432,x:317.7,y:341.05}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:-0.1883,x:444.5,y:155.85}},{t:this.ikNode_117,p:{regX:361.4,rotation:-0.1874,x:420.15,y:267.65,regY:823}},{t:this.ikNode_116,p:{regX:800.7,regY:525.3,rotation:0.2809,x:317.65,y:341}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.6,regY:218,rotation:0.1806,x:445.7,y:156.65}},{t:this.ikNode_117,p:{regX:361.4,rotation:0.1796,x:420.6,y:268.2,regY:822.9}},{t:this.ikNode_116,p:{regX:800.7,regY:525,rotation:0.6267,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.1,rotation:0.5649,x:446.9,y:157.5}},{t:this.ikNode_117,p:{regX:361.6,rotation:0.566,x:421.1,y:268.85,regY:823}},{t:this.ikNode_116,p:{regX:800.8,regY:525.1,rotation:0.9725,x:317.7,y:340.95}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.5,regY:218.2,rotation:0.9532,x:448.05,y:158.35}},{t:this.ikNode_117,p:{regX:361.6,rotation:0.9526,x:421.5,y:269.5,regY:823.1}},{t:this.ikNode_116,p:{regX:800.8,regY:525.2,rotation:1.3183,x:317.7,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).to({state:[{t:this.ikNode_119,p:{regX:152.7,regY:218.1,rotation:1.3414,x:449.25,y:159.05}},{t:this.ikNode_117,p:{regX:361.7,rotation:1.343,x:422,y:270.1,regY:823}},{t:this.ikNode_116,p:{regX:800.6,regY:525.1,rotation:1.6684,x:317.65,y:340.9}}]},1).wait(1));

	// Слой_38
	this.instance = new lib.ногапрямаяpngкопия2();
	this.instance.setTransform(285,379,0.213,0.213);

	this.instance_1 = new lib.ногаpngкопия2();
	this.instance_1.setTransform(264,372,0.2155,0.2155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(90));

	// фон
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B68A76").s().p("EgyAA4PMAAAhwcMBkBgABMAAABwdg");
	this.shape_3.setTransform(319.9,360.15);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(90));

	// нос_и_глаза
	this.instance_2 = new lib.CachedBmp_6();
	this.instance_2.setTransform(984.9,204.3,0.5,0.5);

	this.instance_3 = new lib.CachedBmp_1();
	this.instance_3.setTransform(959.15,206.9,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(90));

	// усвл
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CCCCCC").s().p("ABXAqQgkgKgvgRIgHgDQg1gTgkgTQgkgRACgFQABgFAnALQAnALA0AVIAIADQAvASAhAPQAkATgCAEQAAABAAAAQgBAAAAAAQAAAAgBAAQgBABgBAAQgIAAgcgJg");
	this.shape_4.setTransform(967.2728,237.6708);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CCCCCC").s().p("ABYApQgkgJgwgSIgHgDQg1gSgkgTQglgQACgFQACgFAnAKQAnALA0AUIAJADQAuARAiAQQAjAUgBAEQAAAAgBAAQAAAAgBABQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_5.setTransform(967.2202,237.7415);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("ABYAoQgkgJgvgSIgHgDQg1gRglgSQglgQACgFQABgFAoAKQAnAKA0ATIAJADQAvARAhAQQAkAUgCAEQAAAAgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAQgJAAgbgJg");
	this.shape_6.setTransform(967.1952,237.839);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCCCCC").s().p("ABZAnQgkgJgvgSIgIgDQg1gRglgRQglgPACgFQABgFAoAJQAnAJA0ATIAKADQAvARAhAQQAjAUgBAEQgBAAAAAAQAAAAgBABQAAAAgBAAQgBAAgBAAQgJAAgagJg");
	this.shape_7.setTransform(967.148,237.9364);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CCCCCC").s().p("ABZAmQgkgJgvgSIgHgDQg2gQglgQQgmgPACgFQABgFAoAIQAoAJA0ASIAKADQAvAQAhARQAjAUgBAEQAAAAgBAAQAAAAgBABQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_8.setTransform(967.123,238.0304);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#CCCCCC").s().p("ABZAlQgkgJgvgSIgHgDQg2gOglgRQgmgPACgEQABgFAoAIQAoAIA1ARIAJADQAwAPAgASQAkAUgCAEQAAAAgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAQgJAAgbgJg");
	this.shape_9.setTransform(967.098,238.127);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#CCCCCC").s().p("ABZAkQgkgJgvgSIgHgCQg2gPglgPQgmgOABgFQACgFAnAHQAoAIA1AQIAKADQAwAPAgASQAkAUgBAEQgBAAAAAAQAAABgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgJg");
	this.shape_10.setTransform(967.0502,238.2233);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#CCCCCC").s().p("ABaAjQgkgJgvgSIgHgCQg2gOgmgPQgmgNABgFQACgFAnAHQAoAHA2APIAJADQAwAPAhASQAjAUgBAEQAAAAgBAAQAAABgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_11.setTransform(967.0252,238.3193);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#CCCCCC").s().p("ABaAiQgkgJgvgSIgHgCQg2gNgmgOQgmgOABgEQABgFAoAGQAoAHA1AOIAKACQAwAQAhASQAjAUgBAEQAAAAgBAAQAAABAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgJg");
	this.shape_12.setTransform(967.0018,238.4101);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#CCCCCC").s().p("ABaAhQgkgJgugSIgIgCQg2gMgmgOQgmgMABgFQABgFAoAFQAoAGA2AOIAKACQAwAQAgASQAkAUgCAEQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgJg");
	this.shape_13.setTransform(966.9768,238.5048);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#CCCCCC").s().p("ABaAhQgkgKgugSIgIgCQg2gLgmgNQgngLACgGQAAgEAoAEQApAGA2AMIAKADQAwAPAgATQAkATgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgIg");
	this.shape_14.setTransform(966.9503,238.5989);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#CCCCCC").s().p("ABbAgQgkgKgvgSIgHgBQg3gLgmgNQgngKABgGQABgEAoAEQApAEA2AMIAKADQAwAOAhAUQAjATgBAEQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgIg");
	this.shape_15.setTransform(966.9253,238.6922);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#CCCCCC").s().p("ABbAfQgkgKgugSIgIgBQg2gKgngMQgngLABgFQAAgEApADQAoAEA3ALIAKADQAwAOAhAUQAjATgBAEQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgIg");
	this.shape_16.setTransform(966.9253,238.7848);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#CCCCCC").s().p("ABbAeQgkgLgugRIgIgBQg2gJgngMQgogJACgGQABgEAoADQAoADA2AKIALACQAwAPAhAUQAkATgCAEQAAABgBAAQAAAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgIg");
	this.shape_17.setTransform(966.9003,238.8764);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#CCCCCC").s().p("ABbAdQgkgLgugRIgHgBQg3gIgngLQgngJABgGQABgEAoACQAoADA3AJIAKACQAxAOAgAVQAkATgCAEQAAABAAAAQgBAAAAAAQgBABAAAAQgBAAgBAAQgJAAgbgJg");
	this.shape_18.setTransform(966.8768,238.9556);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#CCCCCC").s().p("ABbAcQgkgKgugSIgHAAQg3gIgngKQgngIAAgGQABgFAoACQApACA3AJIAKACQAwANAhAVQAkAUgCAEQAAAAAAAAQAAAAgBAAQAAABgBAAQgBAAgBAAQgJAAgbgJg");
	this.shape_19.setTransform(966.8527,239.0426);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#CCCCCC").s().p("ABbAbQgkgKgtgRIgIgBQg3gGgngLQgogIABgFQAAgFApABQAoADA3AHIALACQAwANAhAVQAkAUgCAEQAAAAAAAAQAAAAgBABQAAAAgBAAQgBAAgBAAQgJAAgbgJg");
	this.shape_20.setTransform(966.8518,239.128);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#CCCCCC").s().p("ABcAaQgkgKgugRIgHgBQg3gGgogJQgngIAAgFQABgFAoABQApABA3AHIALACQAwAMAhAWQAjAUgBAEQAAAAgBAAQAAABgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_21.setTransform(966.8277,239.2091);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#CCCCCC").s().p("ABcAaQgkgLgugRIgHAAQg3gGgogIQgngHAAgFQAAgFApAAQAoABA4AFIALACQAwANAhAWQAjATgBAEQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgIg");
	this.shape_22.setTransform(966.8277,239.2864);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#CCCCCC").s().p("ABcAZQgkgLgugRIgHAAQg3gFgogIQgngGAAgFQAAgFApgBQAoAAA3AGIAMABQAwAMAhAXQAjATgBAEQAAABgBAAQAAAAgBAAQAAAAgBABQgBAAAAAAQgJAAgbgJg");
	this.shape_23.setTransform(966.8277,239.3614);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#CCCCCC").s().p("ABcAYQgkgKgtgRIgIAAQg3gFgogHQgogGABgFQAAgEAogCQApAAA3AEIAMABQAwAMAhAXQAjAUgBAEQAAAAgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAQgJAAgbgJg");
	this.shape_24.setTransform(966.8018,239.4339);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#CCCCCC").s().p("ABcAZQgkgKgugRIgHAAQg3gFgogJQgngGAAgGQAAgEApgBQAoAAA3AGIAMABQAwAMAhAXQAjAUgBAEQAAAAgBAAQAAAAgBABQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_25.setTransform(966.8277,239.3364);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#CCCCCC").s().p("ABcAaQgkgKgugRIgHgBQg3gGgogJQgngHAAgFQABgFAoAAQApABA3AHIALABQAwANAhAWQAjAUgBAEQAAAAgBAAQAAAAgBABQAAAAgBAAQgBAAAAAAQgJAAgbgJg");
	this.shape_26.setTransform(966.8277,239.2364);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#CCCCCC").s().p("ABbAbQgkgKgtgRIgIgBQg3gHgngKQgogIABgFQAAgFApABQAoACA3AIIALACQAwANAhAVQAkAUgCAEQAAAAAAAAQAAAAgBABQAAAAgBAAQgBAAgBAAQgJAAgbgJg");
	this.shape_27.setTransform(966.8518,239.1273);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#CCCCCC").s().p("ABbAcQgkgKgugSIgHAAQg3gIgngLQgngJABgFQAAgFAoACQApADA3AJIAKACQAwANAhAVQAkAUgCAEQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgJg");
	this.shape_28.setTransform(966.8768,239.0078);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#CCCCCC").s().p("ABbAeQgkgLgugRIgIgBQg2gJgngLQgogKACgFQAAgFApADQAoAEA2AJIALACQAwAPAhAUQAkATgCAEQAAAAgBABQAAAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgIg");
	this.shape_29.setTransform(966.9003,238.8917);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#CCCCCC").s().p("ABbAfQgkgLgugRIgIgBQg3gKgmgMQgngLABgFQABgFAoAEQAoAEA3ALIAKACQAwAPAhAUQAjATgBAEQAAABgBAAQAAAAgBAAQAAAAgBABQgBAAAAAAQgJAAgbgJg");
	this.shape_30.setTransform(966.9253,238.7643);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#CCCCCC").s().p("ABaAgQgkgJgugTIgIgBQg2gLgmgNQgngLACgFQAAgFAoAEQAoAGA2AMIALACQAwAPAgATQAkAUgBAEQgBAAAAAAQAAAAgBAAQAAABgBAAQgBAAgBAAQgJAAgbgJg");
	this.shape_31.setTransform(966.9503,238.6422);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#CCCCCC").s().p("ABaAhQgkgJgugTIgIgBQg2gMgmgOQgmgMABgFQABgFAoAFQAoAGA2AOIAKACQAwAPAgATQAkAUgCAEQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgJg");
	this.shape_32.setTransform(966.9768,238.5114);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#CCCCCC").s().p("ABaAjQgkgKgvgSIgHgCQg2gNgmgOQgmgNABgFQABgFAoAGQAoAHA1AOIAKADQAwAPAhATQAjATgBAEQAAAAgBABQAAAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgIg");
	this.shape_33.setTransform(967.0018,238.3899);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#CCCCCC").s().p("ABZAkQgkgKgvgSIgHgCQg2gOglgPQgmgOABgFQABgEAoAGQAoAIA1APIAKADQAwAPAgATQAkATgBAEQgBABAAAAQAAAAgBAAQAAAAgBAAQgBABgBAAQgJAAgbgJg");
	this.shape_34.setTransform(967.0502,238.2693);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#CCCCCC").s().p("ABZAlQgkgJgvgSIgHgDQg2gOglgRQgmgOACgFQABgFAoAIQAoAIA0ARIAKADQAvAPAhASQAkAUgCAEQAAAAAAAAQAAAAgBABQAAAAgBAAQgBAAgBAAQgIAAgcgJg");
	this.shape_35.setTransform(967.0752,238.127);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#CCCCCC").s().p("ABYAmQgkgJgugSIgIgDQg1gQglgRQgmgPACgFQACgEAnAIQAnAJA1ASIAJADQAwAQAhARQAjAUgBAEQAAAAgBAAQAAABAAAAQgBAAgBAAQAAAAgBAAQgJAAgcgJg");
	this.shape_36.setTransform(967.123,238.0054);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#CCCCCC").s().p("ABYAoQgkgKgvgSIgHgCQg1gSglgRQglgQACgFQABgEAnAJQAoAKA0ASIAJADQAvARAhARQAkATgCAEQAAAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgIAAgcgIg");
	this.shape_37.setTransform(967.1751,237.8864);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#CCCCCC").s().p("ABXApQgkgJgvgSIgHgDQg1gTgkgSQglgQACgFQACgFAnAKQAnALA0AUIAJADQAuARAiAQQAjAUgBAEQAAAAgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAQgJAAgcgJg");
	this.shape_38.setTransform(967.2228,237.7415);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#CCCCCC").s().p("ABXAqQgkgJgvgSIgIgDQg0gTgkgUQgkgRACgFQABgEAnAKQAnAMAzAVIAJADQAvARAhAQQAkATgCAFQAAAAAAAAQAAABgBAAQAAAAgBAAQgBAAgBAAQgIAAgcgJg");
	this.shape_39.setTransform(967.2728,237.6189);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#CCCCCC").s().p("ABWAsQgkgKgvgRIgHgEQg0gUgkgUQgkgSACgFQACgEAnALQAmAMAzAWIAJAEQAuASAhAPQAkATgBAEQAAAAgBABQAAAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgcgIg");
	this.shape_40.setTransform(967.3184,237.4981);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#CCCCCC").s().p("ABWAtQgkgJgwgSIgHgEQgzgWgkgUQgkgSADgFQABgFAnAMQAnAOAyAWIAIAEIBQAhQAjATgBAEQAAAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgIg");
	this.shape_41.setTransform(967.3683,237.354);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#CCCCCC").s().p("ABVAvQgkgKgvgSIgIgEQgzgWgigVQgkgUADgEQABgFAnANQAlAOAzAYIAIAEIBPAhQAkASgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_42.setTransform(967.4398,237.2325);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#CCCCCC").s().p("ABVAwQgkgKgwgSIgHgEQgzgXgigWQgjgUACgFQADgEAlANQAmAPAyAZIAHAEIBQAhQAjASgBAEQAAABAAAAQgBAAAAAAQgBABgBAAQAAAAgBAAQgJAAgbgIg");
	this.shape_43.setTransform(967.493,237.1091);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#CCCCCC").s().p("ABUAxQgkgJgwgSIgIgFQgxgYgigWQgjgVADgFQABgEAmAOQAmAPAxAbIAHADQAuAUAiANQAjASgBAFQAAAAAAAAQAAAAgBABQgBAAAAAAQgBAAgBAAQgJAAgbgIg");
	this.shape_44.setTransform(967.5645,236.987);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#CCCCCC").s().p("ABTAyQgkgJgvgSIgIgFQgygZghgXQgjgWADgEQADgFAlAQQAlAQAxAbIAHADQAtAVAiAMQAkASgBAFQAAAAgBAAQAAABAAAAQgBAAgBAAQAAAAgBAAQgJAAgcgIg");
	this.shape_45.setTransform(967.6144,236.8647);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#CCCCCC").s().p("ABTA0QgkgKgvgSIgJgEQgxgbghgYQghgVACgFQADgFAkAQQAmASAvAbIAIADQAtAWAiAMQAjASgBAEQAAAAAAABQgBAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgHg");
	this.shape_46.setTransform(967.6927,236.7409);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#CCCCCC").s().p("ABTAzQgkgKgvgRIgIgFQgygZghgYQgigWADgEQACgFAlAQQAlAQAxAbIAHADQAuAVAhANQAkASgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_47.setTransform(967.6427,236.8397);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#CCCCCC").s().p("ABUAyQgkgKgwgRIgIgFQgygZghgXQgjgVADgEQACgFAmAPQAlAQAxAaIAHADQAuAVAiANQAjASgBAEQAAAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgHg");
	this.shape_48.setTransform(967.5894,236.9384);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#CCCCCC").s().p("ABUAxQgkgKgwgRIgHgEQgygZgigWQgjgUADgFQABgFAmAPQAmAPAxAaIAIADQAuAUAhANQAkASgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_49.setTransform(967.5395,237.037);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#CCCCCC").s().p("ABVAwQgkgJgwgSIgIgEQgzgXgigWQgigVACgEQACgFAmAOQAmAPAxAZIAIAEQAuATAiANQAjASgBAEQAAAAAAABQgBAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgHg");
	this.shape_50.setTransform(967.4929,237.1356);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#CCCCCC").s().p("ABVAvQgkgJgwgSIgHgEQgzgXgjgVQgjgUADgEQABgFAmAOQAnANAxAZIAIAEIBQAgQAkASgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_51.setTransform(967.443,237.2341);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#CCCCCC").s().p("ABWAuQgkgJgwgSIgIgDQgzgWgjgVQgkgUADgEQACgFAmANQAnANAxAYIAJAEIBQAgQAjASgBAEQAAAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgHg");
	this.shape_52.setTransform(967.3898,237.3325);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#CCCCCC").s().p("ABWAtQgkgJgwgRIgHgEQg0gWgjgUQgkgSADgFQABgFAnANQAmANAzAWIAIAEIBQAgQAkASgBAEQgBABAAAAQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_53.setTransform(967.3433,237.4308);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#CCCCCC").s().p("ABXAsQgkgJgwgRIgIgEQgzgUgkgUQgkgSACgFQACgFAmAMQAnANAzAWIAIADIBRAgQAjASgBAEQAAABAAAAQgBAAAAAAQgBAAgBAAQAAABgBAAQgJAAgbgIg");
	this.shape_54.setTransform(967.2934,237.527);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#CCCCCC").s().p("ABXArQgkgJgwgRIgHgDQg0gUgkgUQgkgRACgFQABgFAnALQAnAMAzAWIAJADQAuARAiAPQAkASgBAEQgBABAAAAQAAAAgBAAQAAAAgBAAQgBABgBAAQgJAAgbgIg");
	this.shape_55.setTransform(967.2461,237.625);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#CCCCCC").s().p("ABYAqQgkgJgwgRIgIgDQg0gTgkgTQglgRACgFQACgEAnAKQAnALAzAVIAJADQAvARAhAPQAkASgBAEQAAAAAAABQgBAAAAAAQgBAAgBAAQAAAAgBAAQgKAAgagHg");
	this.shape_56.setTransform(967.1962,237.7477);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#CCCCCC").s().p("ABYApQgkgJgwgRIgIgDQg0gSglgSQgkgRACgFQABgEAnAKQAnAKA0AUIAJADQAvARAhAPQAkASgBAEQAAAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgHg");
	this.shape_57.setTransform(967.1712,237.8477);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#CCCCCC").s().p("ABYAoQgkgJgwgRIgHgCQg1gSglgSQgkgQABgFQACgEAnAJQAoAKAzATIAJADQAwARAhAPQAkASgBAEQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_58.setTransform(967.1234,237.9452);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#CCCCCC").s().p("ABZAnQglgJgvgQIgIgDQg1gRglgRQglgQACgFQABgEAoAJQAnAJA0ATIAJADQAwAPAhAQQAkASgBAEQAAAAAAABQgBAAAAAAQgBAAgBAAQAAAAgBAAQgJAAgbgHg");
	this.shape_59.setTransform(967.0935,238.0425);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#CCCCCC").s().p("ABZAmQgkgJgwgQIgHgDQg1gQgmgRQglgPACgFQABgEAoAIQAnAJA1ASIAJADQAvAPAiAQQAkASgBAEQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_60.setTransform(967.0463,238.1396);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#CCCCCC").s().p("ABZAlQgkgJgwgRIgHgCQg1gPgmgQQgmgPACgFQABgEAoAHQAoAJA0AQIAKADQAvAPAiARQAkARgBAFQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_61.setTransform(967.0214,238.2581);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#CCCCCC").s().p("ABaAkQglgJgvgQIgHgDQg2gOgmgQQgmgOACgFQABgEAoAHQAoAHA0ARIAKACQAwAPAhARQAkARgBAFQAAAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgHg");
	this.shape_62.setTransform(966.9735,238.3545);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#CCCCCC").s().p("ABaAjQgkgJgwgQIgHgCQg2gOgmgPQgmgOACgFQABgEAoAGQAoAIA1APIAJADQAwAOAiARQAkARgBAFQgBAAAAABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_63.setTransform(966.9485,238.4505);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#CCCCCC").s().p("ABaAiQgkgJgwgQIgHgCQg2gNgmgPQgmgMABgFQABgFAoAGQAoAHA1AOIAKADQAwAOAiARQAkARgBAFQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_64.setTransform(966.9235,238.5539);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#CCCCCC").s().p("ABbAhQglgIgvgRIgHgCQg3gMgmgOQgngMACgFQABgFAoAFQAoAHA2ANIAJADQAwAOAiARQAkARgBAFQAAAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQgKAAgagHg");
	this.shape_65.setTransform(966.8965,238.6609);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#CCCCCC").s().p("ABbAgQgkgIgwgRIgHgBQg2gMgngNQgngMACgFQABgFAoAFQAoAGA2ANIAKACQAwAOAiARQAkARgBAFQgBAAAAAAQAAABgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_66.setTransform(966.8486,238.7609);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#CCCCCC").s().p("ABbAfQgkgIgwgRIgHgBQg2gKgngOQgngLABgFQABgEAoAEQApAEA2ANIAJACQAxAOAiARQAkARgBAFQAAAAgBAAQAAABgBAAQAAAAgBAAQgBAAgBAAQgJAAgbgHg");
	this.shape_67.setTransform(966.8236,238.8734);
	this.shape_67._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4}]}).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_67}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_67).wait(63).to({_off:false},0).wait(27));

	// уснл
	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#CCCCCC").s().p("AiDAiQgBgFAlgOQAmgMA2gOIASgFQArgKAhgFQAogGABAEQABAGgmAMQgkANgzAMIgFACQg2AOgoAGQgXAEgKAAQgHAAAAgCg");
	this.shape_68.setTransform(967.3259,252.0827);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#CCCCCC").s().p("AiDAiQgBgFAlgOQAlgNA3gOIASgFQArgKAhgFQAogFABAEQABAFgmAMQgkANgzAMIgGACQg1AOgoAHQgXAEgKAAQgHAAAAgCg");
	this.shape_69.setTransform(967.3259,252.1153);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#CCCCCC").s().p("AiDAiQgBgEAlgPQAlgNA3gPIBegUQAogFABAEQABAGgmAMQgkANgzALIgGACQg1APgoAHQgXAEgKAAQgHAAAAgCg");
	this.shape_70.setTransform(967.3259,252.1611);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#CCCCCC").s().p("AiDAjQgBgEAkgPQAmgOA2gPIASgFQAsgKAggFQApgFABAEQABAGgnAMQgkAMgyALIgGACQg1AQgoAHQgYAFgKAAQgGAAAAgCg");
	this.shape_71.setTransform(967.3509,252.1955);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#CCCCCC").s().p("AiDAkQgBgFAkgPQAmgOA2gQIASgFQAsgKAggFQApgEABAEQABAFgnAMQgkAMgyALIgGACQg1ARgoAHQgYAFgKAAQgGAAAAgBg");
	this.shape_72.setTransform(967.3509,252.2485);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#CCCCCC").s().p("AiDAkQAAgEAjgQIBugkIBMgOQApgFABAEQABAGgnALQgkAMgyALIgGACQg1ASgnAHQgaAGgJAAQgFAAgBgCg");
	this.shape_73.setTransform(967.3759,252.2952);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#CCCCCC").s().p("AiDAlQAAgFAjgQQAmgPA1gRIATgFIBMgOQApgEABAEQABAFgnAMQgkAMgyAKIgGACQg0ASgoAIQgaAGgKAAQgEAAgBgBg");
	this.shape_74.setTransform(967.3759,252.3309);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#CCCCCC").s().p("AiDAlQAAgEAjgRQAlgPA2gSIATgFQArgJAhgEQAogFABAFQABAFgmALQglAMgyAKIgGACQg0ATgnAIQgaAHgKAAQgEAAgBgCg");
	this.shape_75.setTransform(967.4009,252.3958);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#CCCCCC").s().p("AiCAmQgCgFAkgRIBaghIAUgGIBMgNQApgEAAAEQABAGgmALQglALgyAKIgGACQg0ATgnAJQgbAHgJAAQgBAAgBAAQAAAAgBAAQgBgBAAAAQAAAAAAAAg");
	this.shape_76.setTransform(967.4232,252.4382);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#CCCCCC").s().p("AiCAmQgBgEAjgSQAlgQA1gSIAUgGIBMgNQApgDAAAEQABAFgmALQglALgyAKIgGADQg0ATgnAJQgbAHgJAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAgBAAAAg");
	this.shape_77.setTransform(967.4259,252.4858);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#CCCCCC").s().p("AiCAmQgCgEAkgSIBagjIATgGQAsgIAggEQAqgEAAAEQAAAGgmAKQgkAMgyAJIgGADQg0ATgnAKQgcAIgIAAQgBAAgBAAQgBAAAAgBQgBAAAAAAQAAAAAAgBg");
	this.shape_78.setTransform(967.472,252.5108);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#CCCCCC").s().p("AiCAnQgBgFAjgSIBZgkIAUgGQAsgIAhgEQAogDABAEQAAAFgmALQgkALgyAKIgGACQg0AUgnAKQgbAIgJAAQgBAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAAAg");
	this.shape_79.setTransform(967.4969,252.5691);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#CCCCCC").s().p("AiCAnQgBgEAjgTQAkgQA1gVQAHgEANgCIBMgMQApgDABAEQAAAGgmAKQglALgyAKIgGACQgzAVgnAKQgbAJgJAAQgBAAAAAAQgBAAgBAAQAAgBAAAAQgBAAAAgBg");
	this.shape_80.setTransform(967.5219,252.6092);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#CCCCCC").s().p("AiCAoQAAgFAigTIBYgmQAIgEANgCQArgIAhgDQApgDABAEQAAAGgmAKQglAKgyAKIgGACQgyAWgoAKQgbAJgJAAQgBAAAAAAQgBAAgBAAQAAAAAAAAQgBgBAAAAg");
	this.shape_81.setTransform(967.5246,252.6514);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#CCCCCC").s().p("AiBAoQgCgEAjgTQAkgSA0gWQAIgEANgCIBMgLQApgDABAFQAAAFgmAKQgmAKgxAKIgFADQg0AVgmALQgcAKgJAAQAAAAgBAAQgBAAAAgBQgBAAAAAAQAAAAAAgBg");
	this.shape_82.setTransform(967.5469,252.7094);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#CCCCCC").s().p("AiBApQgCgEAjgUQAkgRAzgXIAVgHQAsgHAhgDQAogDABAFQAAAFgmAKQglAKgxAKIgGACQgzAWgmAMQgcAJgIAAQgBAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAAAg");
	this.shape_83.setTransform(967.5719,252.7344);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#CCCCCC").s().p("AiBApQgBgEAigUIBXgpQAJgEAMgDIBNgKQApgCAAAEQABAGgnAJQglAKgxAKIgGACQgyAXgnAMQgcAJgJAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAAAgBg");
	this.shape_84.setTransform(967.5981,252.7745);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#CCCCCC").s().p("AiBAqQgBgFAigUQAjgSA0gYQAIgEANgDIBMgJQAqgCAAAEQABAFgoAKQgkAKgyAJIgFACQgzAXgmANQgcAKgJAAQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAAAg");
	this.shape_85.setTransform(967.6231,252.8229);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#CCCCCC").s().p("AiAAqQgCgEAigVIBWgrQAJgEANgDQAsgGAggDQAqgCAAAEQABAGgoAJQgkAJgyAKIgFACQgzAYgmANQgdAKgIAAIgCgBg");
	this.shape_86.setTransform(967.648,252.8624);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#CCCCCC").s().p("AiAAqQgCgDAigWQAigTA0gYQAIgFANgDIBNgIQApgCAAAEQABAGgnAIQglAKgxAJIgFACQgzAYgmAOQgcALgIAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAAAAAgBg");
	this.shape_87.setTransform(967.673,252.9058);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#CCCCCC").s().p("AiAArQgBgDAhgWIBWgtQAHgFAOgCIBNgJQApgBAAAEQABAGgnAIQglAJgxAJIgFADQgzAYglAOQgdALgIAAQgBAAAAAAQgBAAAAAAQAAAAgBAAQAAgBAAAAg");
	this.shape_88.setTransform(967.698,252.9345);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#CCCCCC").s().p("AiBApQgCgFAigUQAkgSAzgYQAJgEANgDQAsgGAhgBQAogCABAFQAAAFgnAJQgkAJgyAIIgFACQgzAXgnANQgcAKgIAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAAAAAAAg");
	this.shape_89.setTransform(967.6218,252.6875);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#CCCCCC").s().p("AiCAmQgBgFAigTQAkgRA0gWQAJgFANgCQAsgFAhgBQApgCAAAFQAAAFgnAIQglAJgyAIIgFACQg0AVgmAMQgcAJgIAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQAAgBAAAAg");
	this.shape_90.setTransform(967.5469,252.4507);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#CCCCCC").s().p("AiDAjQAAgEAigSQAlgQA1gVQAHgEAOgCIBNgGQApAAAAAEQAAAGgnAHQgmAJgxAHIgGACQgzATgnALQgcAIgJAAQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAAAAAgBg");
	this.shape_91.setTransform(967.4496,252.1733);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#CCCCCC").s().p("AiEAhQAAgFAjgRQAlgPA1gTQAIgDANgCIBNgFQAqgBAAAFQAAAFgnAIQgmAHgyAHIgGACQg0ASgnAJQgbAHgJAAQgBAAgBAAQgBAAAAAAQgBAAAAgBQgBAAAAAAg");
	this.shape_92.setTransform(967.3746,251.9173);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#CCCCCC").s().p("AiEAeQgCgEAlgQQAlgOA2gRQAIgEANgBIBNgFQApAAAAAFQAAAFgnAHQglAIgzAGIgGABQg1ARgnAIQgZAGgKAAQgFAAAAgCg");
	this.shape_93.setTransform(967.322,251.6393);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#CCCCCC").s().p("AiFAcQAAgFAkgPQAmgNA2gPQAIgEANAAQAtgEAgAAQApAAAAAFQAAAFgnAHQgmAHgyAEIgGACQg1AQgoAHQgZAEgKAAQgGAAAAgBg");
	this.shape_94.setTransform(967.25,251.3844);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#CCCCCC").s().p("AiGAZQAAgFAkgOQAngLA3gOIAUgEQAtgDAgAAQAqABAAAEQgBAGgnAGQgmAHgzAEIgFABQg3APgnAFQgXAEgKAAQgHAAgBgCg");
	this.shape_95.setTransform(967.2247,251.1042);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#CCCCCC").s().p("AiGAWQgBgEAlgNQAngLA4gMQAIgDAMAAIBNgCQApABAAAEQAAAGgoAGQglAGgzAEIgGABQg3ANgoAEQgUACgLAAQgJAAAAgCg");
	this.shape_96.setTransform(967.1747,250.844);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#CCCCCC").s().p("AiHATQAAgEAmgMQAngJA3gLIAUgCQAtgDAhABQAoABABAFQAAAGgoAFQgmAFgzAEIgGABQg3ALgoADIgcACQgMAAgBgDg");
	this.shape_97.setTransform(967.125,250.5514);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#CCCCCC").s().p("AiHARQAAgEAlgLQAogIA4gJIATgCQAugCAgABQAoABABAFQAAAGgoAFQgmAEgzAEIgGABQg3AJgoACIgaABQgOAAgBgDg");
	this.shape_98.setTransform(967.1,250.2933);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#CCCCCC").s().p("AiHAOQAAgEAmgKQAogHA4gHIBggCQAqACgBAFQAAAFgoAEQglAFg0ADIgGABQg3AHgpABIgRAAQgXAAAAgDg");
	this.shape_99.setTransform(967.0753,250.0438);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#CCCCCC").s().p("AiHALQgBgEAngIIBhgMIASgBQAtgCAgACQAqADgBAFQAAAFgoADQglAGg1ACIgGAAQg2AGgpgBIgMABQgdAAABgFg");
	this.shape_100.setTransform(967.0503,249.7512);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#CCCCCC").s().p("AhfANQgpAAABgFQAAgFAmgGQApgGA4gDIBgAAQApAEAAAEQAAAEgpAEQglAFg1ABIgFABQgpACggAAIgXAAg");
	this.shape_101.setTransform(967.0497,249.5955);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#CCCCCC").s().p("AhgALQgogCAAgFQAAgEAngFQAogFA5gCIBgACQAoAEABAEQgBAEgoAEQgmAEg0ABIgGAAIgvACQgbAAgWgCg");
	this.shape_102.setTransform(967.0747,249.3568);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#CCCCCC").s().p("AAAAMQg4AAgogDQgogDAAgFQAAgEAogEQAogEA4AAIBgADQApAEAAAEQgBAFgoADQgmAEg0AAg");
	this.shape_103.setTransform(967.0753,249.175);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#CCCCCC").s().p("AAFAMIgFAAQg4gBgogFQgogFAAgDQABgFAngDQAogCA4ABIBgAEQApAEAAAEQgBAFgoADQgiADgtAAIgMAAg");
	this.shape_104.setTransform(967.0753,249.0206);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#CCCCCC").s().p("AAFANIgFAAQg5gDgogGQgngFABgFQABgEAngDQAoAAA3ADIATAAQAtACAgADQAoAEAAAEQAAAFgoADQghADgrAAIgPgBg");
	this.shape_105.setTransform(967.0997,248.8036);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#CCCCCC").s().p("AAFAOIgGAAQg4gEgngIQgpgFACgFQABgFAngBQAoABA4AEIBfAGQAoAEAAAFQAAAFgoACQgaACgfAAIgigBg");
	this.shape_106.setTransform(967.1223,248.55);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#CCCCCC").s().p("AAEAQIgFgBQg4gGgngJQgogHABgFQABgEAnAAQApACA3AGIBeAHQAqAFgBAEQgBAGgoABQgVACgZAAIgtgBg");
	this.shape_107.setTransform(967.1499,248.3169);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#CCCCCC").s().p("AAEASIgFgBQg4gIgngJQgogJABgFQACgEAnABQAoADA3AIIASABQAsADAhADQAoAGAAAEQgBAGgoABIgjABIg4gBg");
	this.shape_108.setTransform(967.1741,248.0481);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#CCCCCC").s().p("AADATIgFgBQg4gKgmgKQgngKABgFQABgEAnACQApAEA2AKIARACQAtADAgADQApAGgBAFQAAAGgoAAIgbABQgdAAgkgCg");
	this.shape_109.setTransform(967.2241,247.7804);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#CCCCCC").s().p("AACAUIgFgBQg3gLgmgMQgngLABgFQACgEAnAEQAoAFA2ALIARADQAtACAgAFQAoAGAAAFQgBAFgoABIgSAAQggAAgqgDg");
	this.shape_110.setTransform(967.2972,247.517);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#CCCCCC").s().p("AACATIgFgBQg3gKgngLQgngLACgEQABgFAnADQApAFA2ALIARACQAsACAhAFQAoAGAAAFQgBAFgoABIgRAAQghAAgqgDg");
	this.shape_111.setTransform(967.2722,247.6261);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#CCCCCC").s().p("AADATIgFgBQg4gKgmgKQgngLABgEQABgFAnADQApAEA2AKIARACQAtADAgAEQApAGAAAFQgCAFgnABIgZAAQgeAAglgCg");
	this.shape_112.setTransform(967.2488,247.7279);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#CCCCCC").s().p("AADASIgFgBQg4gJgngKQgngJABgFQACgFAnACQAoAEA3AJIBeAJQApAGAAAFQgCAFgnABIgYAAQgeAAgmgCg");
	this.shape_113.setTransform(967.2238,247.8167);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#CCCCCC").s().p("AAEARIgFgBQg4gIgngJQgngJABgFQABgEAnABQAoADA3AIIBfAJQAoAGAAAFQgBAFgoABIgbAAQgdAAgjgCg");
	this.shape_114.setTransform(967.1991,247.9313);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#CCCCCC").s().p("AAEAQIgFAAQg4gIgngIQgogJABgFQABgEAoABQAoACA3AIIBfAIQAoAGAAAFQgBAFgoABIgbAAQgdAAgjgCg");
	this.shape_115.setTransform(967.1741,248.0159);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#CCCCCC").s().p("AAEAQIgFgBQg4gGgngJQgogIABgEQABgFAnAAIByALQAtACAgAEQAoAGAAAFQgBAFgoABIgeABIg9gCg");
	this.shape_116.setTransform(967.15,248.1031);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#CCCCCC").s().p("AAEAPIgFgBQg4gFgngJQgogGABgFQABgFAnAAQApACA3AFIASACQAtACAgAFQApAFgBAFQAAAEgoACIgkABIg4gCg");
	this.shape_117.setTransform(967.1491,248.2071);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#CCCCCC").s().p("AAEAOIgFAAQg4gFgngIQgogGABgFQABgEAngBQAoABA4AFIASABQAtADAgAEQApAFgBAEQAAAGgoABIgmABQgZAAgdgCg");
	this.shape_118.setTransform(967.125,248.3068);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#CCCCCC").s().p("AAFAOIgGAAQg4gFgngHQgogFABgFQABgFAngBIByAGQAtACAgAEQApAFgBAFQAAAFgoABIgqABIgxgBg");
	this.shape_119.setTransform(967.125,248.3875);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#CCCCCC").s().p("AAFANIgFAAQg5gDgogHQgngFAAgFQACgFAngBQAogBA3AEIATABQAtACAhAEQAoAFgBAFQAAAFgoABIgqABIgxgBg");
	this.shape_120.setTransform(967.1,248.4844);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#CCCCCC").s().p("AAFANIgFgBQg5gCgogHQgngEAAgFQACgEAngDQAoAAA3ACIATABQAtACAhAEQAoAFgBAFQAAAFgoACIgqABIgxgBg");
	this.shape_121.setTransform(967.1,248.5583);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#CCCCCC").s().p("AAFAMIgFAAQg4gCgpgFQgngFAAgEQAAgFAogDQApgBA3ACIBhAHQAoAFgBAEQAAAGgoABIgqABIgxgBg");
	this.shape_122.setTransform(967.1,248.6054);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#CCCCCC").s().p("AAAAMQg4gBgogFQgogFAAgDQABgFAngDQAogCA4ABIATAAQAtADAgAEQAqAEgBAFQgBAFgoACIhbAAg");
	this.shape_123.setTransform(967.0762,248.6583);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#CCCCCC").s().p("AAFAMIgFAAQg4AAgogFQgogEAAgEQABgEAngEQAogCA4AAIATAAQAtACAgAEQAqAFgBAEQgBAGgoABQgVABgaAAIgsAAg");
	this.shape_124.setTransform(967.0762,248.7444);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#CCCCCC").s().p("AAGAMIgGAAQg4AAgogEQgogDAAgFQAAgDAogFIBzgDQAtABAgAFQAqAFgBAEQgBAFgoACQgYABgdAAIglAAg");
	this.shape_125.setTransform(967.0762,248.7781);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#CCCCCC").s().p("AAGAMIgGAAQg4ABgogDQgogCAAgGQAAgDAngFQApgEA4gBIBgAGQAqAFgBAEQgBAFgoACQgYABgdAAIglAAg");
	this.shape_126.setTransform(967.0759,248.7781);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#CCCCCC").s().p("AhgALQgogCAAgFQAAgEAngFQAogEA5gCQAJgCAKACQAtABAgAEQAqAGgBADQgBAGgoABQgmADg0gBIgGAAIgsABQgdAAgXgCg");
	this.shape_127.setTransform(967.0759,248.8146);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#CCCCCC").s().p("AhgAMQgogCAAgFQAAgEAngFQAogFA5gDIATAAQAtABAgAEQAqAGgBADQgBAGgoABQgmADg0gBIgGAAQgeACgaAAIgogBg");
	this.shape_128.setTransform(967.0759,248.9068);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#CCCCCC").s().p("AhgANQgogBAAgFQAAgEAngGQAogFA4gEIAUgBQAtACAgAEQAqAFgBAEQgBAFgoACQgmACg0AAIgGAAQglADgeAAIgdgBg");
	this.shape_129.setTransform(967.0759,248.9583);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#CCCCCC").s().p("AhgAOQgnAAgBgFQAAgFAngGIBggKIAUgBIBNAFQAqAGgBADQgBAGgoABQgmADg0gBIgGABQgpADgiAAIgVAAg");
	this.shape_130.setTransform(967.0762,249.0438);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#CCCCCC").s().p("AhfAPQgpAAAAgFQAAgEAngHQAogHA4gFIAUgBIBNAFQApAGAAADQgBAGgoABQgmADg0AAIgGAAQgvAFgkAAIgMAAg");
	this.shape_131.setTransform(967.075,249.1327);
	this.shape_131._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_68}]}).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape_84}]},1).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_131}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_131).wait(63).to({_off:false},0).wait(27));

	// усвп
	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#CCCCCC").s().p("AiEAfQgBgFAmgNQAmgNA3gMIAMgDQAvgLAjgEQAogFABAEQABAGgmAMQgmANg2AMIgBAAQg2ANgoAFQgWAEgKAAQgIAAgBgDg");
	this.shape_132.setTransform(1029.2234,241.4644);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#CCCCCC").s().p("AiEAeQgCgFAngNQAmgMA3gMIANgDQAugKAjgEQAogFABAFQABAGgmALQgmAMg2ALIgBABQg2AMgpAFQgVADgKAAQgJAAAAgCg");
	this.shape_133.setTransform(1029.2235,241.5571);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#CCCCCC").s().p("AiEAcQgCgFAngNQAmgLA3gMIANgDQAvgIAjgEQAogEABAFQABAFgnALQgmALg2ALIgBAAQg2AMgpAEQgWAEgKAAQgIAAAAgDg");
	this.shape_134.setTransform(1029.2485,241.7121);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#CCCCCC").s().p("AiFAbQgBgFAmgNQAngLA3gMIANgCQAvgIAjgDQAogDABAFQAAAFgmAKQgnAKg1AKIgCABQg1ALgpAEQgWADgKAAQgJAAAAgCg");
	this.shape_135.setTransform(1029.2972,241.8324);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#CCCCCC").s().p("AiFAZQgCgFAngMQAngLA2gLIAOgDQAvgHAjgCQApgCAAAEQABAGgnAJQgnAJg2AJIgBABQg2ALgpAEQgUADgKAAQgKAAAAgDg");
	this.shape_136.setTransform(1029.3234,241.9758);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#CCCCCC").s().p("AiFAYQgCgFAngNQAngKA3gLIAOgDQAvgGAjgBQAogCABAFQABAGgoAIQgnAIg2AJIgBAAQg2ALgpADQgVADgKAAQgJAAAAgCg");
	this.shape_137.setTransform(1029.3484,242.1142);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#CCCCCC").s().p("AiGAWQgBgFAmgMQAngKA3gLIAPgCQAvgFAjgBQAogBABAFQAAAFgnAIIhdAPIgCAAQg1ALgpADQgUADgKAAQgKAAgBgDg");
	this.shape_138.setTransform(1029.3722,242.26);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#CCCCCC").s().p("AiGAVQgBgFAngMQAmgKA3gKIAPgCQAwgFAjAAQAoAAAAAFQAAAFgnAHQgnAHg2AGIgCABQg1AKgpADQgTADgKAAQgLAAgBgDg");
	this.shape_139.setTransform(1029.3972,242.3565);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#CCCCCC").s().p("AiGAUQgCgFAngMQAngKA3gKQAGgCAJAAQAwgDAjAAQAoABAAAFQAAAGgnAGQgnAGg3AFIgBAAQg2ALgpACIgdADQgLAAAAgDg");
	this.shape_140.setTransform(1029.4222,242.4566);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#CCCCCC").s().p("AiGATQgCgFAngMQAngJA3gKIAQgCQAvgCAjABQAoABABAFQAAAGgoAFQgnAFg3AFIgBAAQg2AKgpACIgdACQgLAAAAgCg");
	this.shape_141.setTransform(1029.4472,242.5766);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#CCCCCC").s().p("AiGARQgCgFAngLQAngJA4gKIAPgBQAwgCAjACQAoADAAAEQAAAGgoAFQgnAEg3AEIgBAAQg2AKgpABIgcADQgMAAAAgEg");
	this.shape_142.setTransform(1029.4472,242.6513);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#CCCCCC").s().p("AiHARQgBgFAngLQAngJA3gJQAGgCAKAAQAvAAAkACQAoADAAAFQAAAGgoADQgoAEg2ADIgBAAQg3AKgoABIgbACQgNAAgBgDg");
	this.shape_143.setTransform(1029.4722,242.7292);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#CCCCCC").s().p("AiHAQQgBgFAngLQAngIA3gJIAQgBIBTADQAoAEAAAFQAAAFgoACQgoAFg2ABIgBAAQg3AJgoACIgbABQgOAAAAgDg");
	this.shape_144.setTransform(1029.4722,242.7842);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#CCCCCC").s().p("AiHAQQgBgGAngKQAngIA4gJIAQgBQAvABAjAEQAoAEAAAFQAAAFgoACQgoADg2ABIgBAAQg3AJgoABIgbACQgOAAAAgDg");
	this.shape_145.setTransform(1029.4973,242.8342);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#CCCCCC").s().p("AiHAPQAAgFAmgKQAngIA3gIQAHgCAKABQAvACAkAEQAoAGgBAFQgBAEgoACQgnACg2AAIgBAAQg3AIgpABIgZACQgPAAAAgEg");
	this.shape_146.setTransform(1029.5,242.8479);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#CCCCCC").s().p("AiHAOQAAgFAmgJQAngJA3gIIARAAQAwADAjAFQAoAGgBAEQgBAFgoABQgnACg2gCIgBABQg3AHgpABIgZACQgPAAAAgEg");
	this.shape_147.setTransform(1029.5,242.905);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#CCCCCC").s().p("AiHAOQAAgFAmgJQAngJA4gHQAGgCAKACQAwAEAjAFQAnAHAAAEQgBAFgoABQgoABg1gDIgBAAQg3AIgoABIgXABQgSAAAAgEg");
	this.shape_148.setTransform(1029.4997,242.9042);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgIQAngJA4gHQAGgBALABQAwAFAiAGQAnAHAAAFQgBAFgoAAQgoAAg1gEIgBABQg3AHgoAAIgWABQgTAAAAgEg");
	this.shape_149.setTransform(1029.4997,242.9516);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#CCCCCC").s().p("AiHANQgBgFAngIQAogIA3gHQAGgCALACQAwAGAiAHQAoAHgBAFQgBAFgogBQgoAAg1gFIgCAAQg2AHgpAAIgVABQgTAAAAgEg");
	this.shape_150.setTransform(1029.5009,242.9819);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgJQAogIA4gGQAFgCAMADQAvAGAjAIQAnAIgBAEQgCAGgngCQgpgCg0gFIgBAAQg3AHgpAAIgVABQgTAAAAgEg");
	this.shape_151.setTransform(1029.5,243.0109);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#CCCCCC").s().p("ABfAQQgogCg1gGIgBAAQg3AHgpgBQgnADgBgGQAAgGAngHQAngIA4gGQAGgBALACQAwAHAiAIQAnAJgBAFQgBAEgQAAIgYgCg");
	this.shape_152.setTransform(1029.4759,243.1998);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#CCCCCC").s().p("ABfAQQgpgBg1gGIgBABQg3AGgoAAQgoACAAgFQgBgFAngJQAogHA3gHQAGgBAMACQAuAGAjAIQAoAIgBAEQgBAEgZAAIgPAAg");
	this.shape_153.setTransform(1029.5009,243.0339);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgJQAogIA3gGQAHgCALACQAvAGAiAGQAnAIAAAEQgBAGgogBQgogBg1gEIgBAAQg3AGgpABIgVABQgTAAAAgEg");
	this.shape_154.setTransform(1029.4997,243.0069);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgIQAogIA3gHQAGgCALACQAwAEAiAHQAnAGAAAFQgBAFgoAAQgoABg1gEIgBAAQg3AHgpAAIgVABQgTAAAAgEg");
	this.shape_155.setTransform(1029.4997,242.9766);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgIQAngIA4gIQAGgBAKABQAwADAjAGQAoAHgBAEQgBAFgoABQgoABg1gDIgBABQg3AHgpAAIgVABQgTAAAAgEg");
	this.shape_156.setTransform(1029.5,242.9516);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#CCCCCC").s().p("AiHAOQAAgGAmgIQAngJA4gHIAQAAQAvADAkAEQAoAGgBAEQgBAGgoABQgnACg2gCIgBABQg3AHgpABIgWAAQgSAAAAgDg");
	this.shape_157.setTransform(1029.5,242.9417);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#CCCCCC").s().p("AiHAOQAAgFAmgJQAngJA3gHIARgBQAvACAjAEQAoAFAAAFQgBAFgoACQgnACg2AAIgBAAQg3AIgoABIgXABQgSAAAAgEg");
	this.shape_158.setTransform(1029.4997,242.9167);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#CCCCCC").s().p("AiHAOQAAgFAmgJQAngJA4gIIAQAAQAvABAjADQAoAEAAAFQAAAFgoACQgoAEg2AAIgCABQg2AHgoABIgaACQgPAAAAgEg");
	this.shape_159.setTransform(1029.475,242.905);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#CCCCCC").s().p("AiHAPQAAgFAmgKQAngJA4gIIAPgBQAwAAAjADQAoADAAAFQgBAGgnACQgoAFg2ABIgCABQg2AHgoACIgaACQgPAAAAgEg");
	this.shape_160.setTransform(1029.4747,242.855);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#CCCCCC").s().p("AiGAPQgBgFAmgKQAogIA3gJIAPgBQAwgBAjACQAoADAAAFQAAAFgoAEQgnAEg3AEIgBAAQg3AIgoABIgaACQgOAAAAgEg");
	this.shape_161.setTransform(1029.4497,242.8019);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#CCCCCC").s().p("AiGARQgBgFAmgLQAngIA4gJIAPgBQAvgCAjABQAoACABAFQAAAFgoAFQgnAFg3AEIgBAAQg3AJgoABIgbACQgNAAAAgDg");
	this.shape_162.setTransform(1029.4497,242.7425);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#CCCCCC").s().p("AiGASQgBgFAmgLQAngJA4gJIAOgBQAwgDAjABQAoABAAAFQAAAFgnAGQgnAFg3AGIgBAAQg3AJgoABIgbACQgNAAAAgDg");
	this.shape_163.setTransform(1029.4247,242.6467);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#CCCCCC").s().p("AiGATQAAgFAmgLQAngJA3gJIAOgCQAwgDAjgBQAoABAAAFQAAAFgnAHQgnAGg2AGIgCAAQg2AJgoACIgbACQgNAAgBgDg");
	this.shape_164.setTransform(1029.3997,242.5342);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#CCCCCC").s().p("AiGAUQAAgFAmgLQAngKA3gJIAOgBQAvgFAjgBQAoAAABAFQAAAFgnAIIhdAOIgCAAQg2AJgoACIgbACQgNAAgBgDg");
	this.shape_165.setTransform(1029.3747,242.4319);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#CCCCCC").s().p("AiGAVQAAgFAmgLQAngJA3gKIANgCQAwgFAjgCQAoAAAAAEQABAGgnAIQgnAIg2AIIgCAAQg2AKgoABIgcACQgMAAgBgDg");
	this.shape_166.setTransform(1029.3509,242.2988);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#CCCCCC").s().p("AiFAXQgBgFAmgMQAngJA3gKIANgCQAwgHAjgCQAogCAAAFQABAGgnAIQgnAJg2AJIgBAAQg3AKgoACIgdACQgLAAAAgCg");
	this.shape_167.setTransform(1029.3259,242.178);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#CCCCCC").s().p("AiFAYQAAgFAmgMQAmgKA3gJIANgDQAwgHAigDQAogCABAEQAAAGgmAJQgnAKg1AKIgCAAQg2AKgoACIgdADQgLAAgBgDg");
	this.shape_168.setTransform(1029.2997,242.0508);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#CCCCCC").s().p("AiFAZQAAgFAmgLQAmgKA3gKIANgDQAvgJAjgDQAogDABAFQAAAFgmAKQgmALg3ALIgBAAQg2AKgoADIgdACQgLAAgBgDg");
	this.shape_169.setTransform(1029.2747,241.9095);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#CCCCCC").s().p("AiEAbQgBgGAmgLQAngKA3gKIAMgEQAugIAjgEQAogFABAFQABAGgmALQgnALg1ALIgBAAQg3ALgoADQgTADgKAAQgLAAAAgDg");
	this.shape_170.setTransform(1029.226,241.7999);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#CCCCCC").s().p("AiEAcQgBgGAmgLQAngLA2gKIANgDQAugJAjgGQAogFABAFQABAGgmALQgmAMg2ANIgCAAQg1ALgpADQgTADgKAAQgLAAAAgDg");
	this.shape_171.setTransform(1029.201,241.6625);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#CCCCCC").s().p("AiEAeQAAgFAlgNQAngLA3gKIAMgDQAugLAigFQAogGABAFQABAFglANQgmAMg2AOIgBAAQg2AMgoADQgUADgKAAQgKAAgBgDg");
	this.shape_172.setTransform(1029.151,241.5239);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#CCCCCC").s().p("AiDAfQgBgFAmgMQAmgLA3gLIAMgDQAugMAigGQAogGABAEQABAGglANQgmANg1APIgCAAQg1AMgpADQgUADgKAAQgKAAAAgDg");
	this.shape_173.setTransform(1029.101,241.3895);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#CCCCCC").s().p("AiDAhQAAgFAlgNQAngMA2gKIAMgDQAtgMAjgIQAngHABAFQACAFglAOQgmAOg1AQIgBAAQg2AMgoADQgVADgKAAQgJAAgBgCg");
	this.shape_174.setTransform(1029.0526,241.2315);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#CCCCCC").s().p("AiDAgQgBgFAmgNQAmgLA3gKIALgDQAugNAjgGQAngHACAFQABAFgmAOQglANg1AQIgCAAQg1ALgpADQgUADgKAAQgKAAAAgCg");
	this.shape_175.setTransform(1029.101,241.3315);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#CCCCCC").s().p("AiDAfQgBgFAmgNQAngLA2gKIAMgDQAugMAigFQAogHABAFQABAFglANQgmAOg1AOIgCAAQg1AMgpADQgUACgKAAQgKAAAAgCg");
	this.shape_176.setTransform(1029.126,241.4455);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#CCCCCC").s().p("AiEAeQAAgGAlgMQAngLA3gJIAMgDQAugLAigGQAogGABAFQABAGglAMQgmANg2AOIgBAAQg2AKgoAEQgUACgKAAQgKAAgBgCg");
	this.shape_177.setTransform(1029.151,241.5489);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#CCCCCC").s().p("AiEAcQAAgFAmgLQAmgMA3gJIAMgDQAugKAjgGQAogEABAEQABAFgmANQgmALg2AOIgBAAQg2AKgoADQgTADgKAAQgLAAgBgDg");
	this.shape_178.setTransform(1029.176,241.6499);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#CCCCCC").s().p("AiEAbQgBgFAmgLQAngLA3gJIAMgDQAugKAjgFQAogEABAEQABAGgmALQgmAMg2ANIgCAAQg1AKgpADIgcACQgLAAgBgDg");
	this.shape_179.setTransform(1029.201,241.7191);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#CCCCCC").s().p("AiEAaQgBgFAmgLQAngKA3gKIAMgDQAugJAjgEQAogEABAFQABAFgmALQgnALg1AMIgBAAQg3AKgoADIgdACQgLAAAAgDg");
	this.shape_180.setTransform(1029.226,241.825);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#CCCCCC").s().p("AiFAZQAAgFAmgLQAmgKA3gJIANgDQAugJAjgDQApgEAAAFQABAFgmALQgmAKg3AMIgBAAQg2AKgoACIgdACQgLAAgBgDg");
	this.shape_181.setTransform(1029.2509,241.93);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#CCCCCC").s().p("AiFAYQAAgFAmgLQAngKA3gJIAMgCQAvgIAjgEQAogDABAFQABAFgnALQgnAJg2ALIgBAAQg2AKgoACIgcACQgMAAgBgDg");
	this.shape_182.setTransform(1029.2759,242.0163);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#CCCCCC").s().p("AiFAXQgBgFAmgLQAngKA3gJIANgCQAvgHAjgDQAogCABAEQABAGgnAJQgnAKg2AKIgBAAQg3AJgoACIgaACQgNAAgBgDg");
	this.shape_183.setTransform(1029.3009,242.1284);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#CCCCCC").s().p("AiFAWQgBgFAmgLQAngJA3gJIANgCQAwgHAigCQApgCAAAEQAAAGgmAJQgnAJg2AJIgBAAQg3AJgoACIgaACQgOAAAAgDg");
	this.shape_184.setTransform(1029.3247,242.2284);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#CCCCCC").s().p("AiFAVQgBgFAmgLQAngJA3gJIANgCQAvgGAkgCQAogBABAEQAAAGgnAJQgnAIg3AJIAAAAQg3AJgoABIgaACQgOAAAAgDg");
	this.shape_185.setTransform(1029.3497,242.3155);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#CCCCCC").s().p("AiGAUQAAgGAmgKQAngIA3gJIANgCQAwgFAjgCQAogBAAAFQABAFgnAIQgnAIg2AIIgCAAQg2AJgoABIgbACQgOAAAAgDg");
	this.shape_186.setTransform(1029.3509,242.4067);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#CCCCCC").s().p("AiGASQAAgFAmgKQAngIA3gJIAOgBQAvgFAjgBQAogBABAFQAAAFgnAIIhdAPIgCAAQg2AIgoABIgaACQgPAAAAgEg");
	this.shape_187.setTransform(1029.3747,242.5025);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#CCCCCC").s().p("AiGASQAAgFAmgKQAngJA3gIIAOgBQAvgFAjAAQApAAAAAFQAAAFgnAHIhdAOIgCAAQg2AHgoACIgaABQgPAAAAgDg");
	this.shape_188.setTransform(1029.3997,242.58);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#CCCCCC").s().p("AiGARQAAgFAmgKQAngIA3gIIAOgCQAwgDAjgBQAoABAAAFQAAAFgnAHQgnAGg2AGIgCAAQg2AIgoABIgaACQgPAAAAgEg");
	this.shape_189.setTransform(1029.3997,242.655);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#CCCCCC").s().p("AiGAQQgBgFAngKQAngIA3gHIAOgCQAwgDAjABQAoABAAAEQAAAGgnAGQgnAGg3AFIgBAAQg3AIgoABIgWAAQgSAAAAgDg");
	this.shape_190.setTransform(1029.4247,242.7381);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#CCCCCC").s().p("AiGAPQgBgGAngJQAngIA3gHIAOgBQAwgCAjAAQAoACAAAFQAAAFgnAGQgnAFg3AEIgBABQg3AHgoABIgWABQgSAAAAgEg");
	this.shape_191.setTransform(1029.4247,242.8117);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#CCCCCC").s().p("AiGAOQgBgFAmgJQAogHA3gIIAPgBQAvgCAjACQAoABABAFQAAAGgoAEQgnAGg3ADIgBABQg3AHgoAAIgVABQgTAAAAgEg");
	this.shape_192.setTransform(1029.4497,242.8819);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#CCCCCC").s().p("AiGAOQgBgFAmgJQAogIA3gHIAPgBQAwgBAjACQAoACAAAFQAAAGgoADQgnAGg3ACIgBABQg3AHgoAAIgVAAQgTAAAAgDg");
	this.shape_193.setTransform(1029.4497,242.9319);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgIQAngIA4gHIAPgBQAvAAAjACQApADAAAFQgBAFgnADQgoAFg2ACIgCABQg2AGgpAAIgVABQgSAAgBgEg");
	this.shape_194.setTransform(1029.4747,242.9841);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#CCCCCC").s().p("AiHANQAAgFAmgJQAogHA3gHIAPgBQAwAAAjADQAoADAAAGQgBAEgnAEQgoAEg2ABIgCABQg2AGgpAAIgVABQgSAAgBgEg");
	this.shape_195.setTransform(1029.4747,243.0141);
	this.shape_195._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_132}]}).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_168}]},1).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_171}]},1).to({state:[{t:this.shape_172}]},1).to({state:[{t:this.shape_173}]},1).to({state:[{t:this.shape_174}]},1).to({state:[{t:this.shape_175}]},1).to({state:[{t:this.shape_176}]},1).to({state:[{t:this.shape_177}]},1).to({state:[{t:this.shape_178}]},1).to({state:[{t:this.shape_179}]},1).to({state:[{t:this.shape_180}]},1).to({state:[{t:this.shape_181}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_183}]},1).to({state:[{t:this.shape_184}]},1).to({state:[{t:this.shape_185}]},1).to({state:[{t:this.shape_186}]},1).to({state:[{t:this.shape_187}]},1).to({state:[{t:this.shape_188}]},1).to({state:[{t:this.shape_189}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.shape_191}]},1).to({state:[{t:this.shape_192}]},1).to({state:[{t:this.shape_193}]},1).to({state:[{t:this.shape_194}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_195}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_195).wait(63).to({_off:false},0).wait(27));

	// уснп
	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#CCCCCC").s().p("ABVAvQgngLgzgXIgIgDQgugTghgTQgjgSADgGQACgGAmALQAkAKAvAVIAHADQAzAWAkATQAiAUgCAFQAAACgFAAQgJAAgagIg");
	this.shape_196.setTransform(1027.4721,256.4086);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#CCCCCC").s().p("ABVAvQgmgLg0gYIgHgDQgvgTgggTQgjgSACgGQACgFAmAKQAkALAwAUIAGAEQA0AVAjAUQAjAVgDAFQAAAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQgKAAgagIg");
	this.shape_197.setTransform(1027.428,256.4757);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#CCCCCC").s().p("ABUAvQgmgMgzgXIgHgEQgvgTgggSQgjgSACgGQACgFAmAKQAkAKAwAVIAGADQA0AXAjAUQAiAVgCAFQAAAAgBAAQAAABAAAAQgBAAgBAAQAAAAgBAAQgJAAgcgJg");
	this.shape_198.setTransform(1027.403,256.5484);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#CCCCCC").s().p("ABUAvQgmgMgygYIgIgEQgugUghgRQgjgSACgGQADgFAmAKQAkAKAvAVIAHADQAzAXAjAVQAiAVgCAFQAAABgBAAQAAAAgBAAQAAABgBAAQgBAAgBAAQgJAAgbgKg");
	this.shape_199.setTransform(1027.3782,256.6213);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#CCCCCC").s().p("ABUAwQgmgNgygZIgHgEQgugUghgRQgjgSACgGQACgFAmAKQAkALAvAUIAIAEQAzAYAiAUQAiAWgDAFQAAAAAAABQgBAAAAAAQgBAAAAABQgBAAgBAAQgJAAgbgKg");
	this.shape_200.setTransform(1027.3318,256.6942);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#CCCCCC").s().p("ABUAwQgmgOgygZIgHgEQgugUghgRQgjgSACgGQACgFAmAKQAkALAvAUIAIAEQAzAYAiAVQAiAXgDAFQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgKg");
	this.shape_201.setTransform(1027.3068,256.7673);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#CCCCCC").s().p("ABUAwQgmgOgygaIgHgDIhPglQgjgSACgGQADgFAmAKQAkAKAvAUIAIAEQAyAaAiAVQAhAWgCAFQAAABgBAAQAAAAgBAAQAAABgBAAQgBAAAAAAQgJAAgbgLg");
	this.shape_202.setTransform(1027.2754,256.8173);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#CCCCCC").s().p("ABUAxQgmgPgxgaIgHgEIhPglQgjgSACgGQACgFAmAKQAkAKAwAUIAIAFQAxAZAiAWQAhAYgDAEQAAAAAAABQgBAAAAAAQAAAAgBAAQgBABAAAAQgJAAgbgLg");
	this.shape_203.setTransform(1027.2285,256.8904);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#CCCCCC").s().p("ABTAwQgmgPgwgbIhWgoQgjgSACgGQACgFAmAKQAkAKAwAUIAIAFQAxAaAiAWQAgAYgCAFQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAgBAAQgIAAgcgMg");
	this.shape_204.setTransform(1027.2035,256.962);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#CCCCCC").s().p("ABTAxQgmgPgwgcIgHgEIhPgkQgjgSACgGQADgFAmAKQAkAKAwAUIAIAEQAxAbAhAXQAgAYgDAFIgDABQgIAAgcgMg");
	this.shape_205.setTransform(1027.1573,257.0173);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#CCCCCC").s().p("ABTAxQgmgPgvgdIgHgEQgtgVgigPQgjgSACgGQACgFAmAKQAkAKAwAUIAIAFQAxAbAhAXQAgAYgDAFQAAAAAAABQgBAAAAAAQgBAAAAAAQgBABAAAAQgJAAgbgNg");
	this.shape_206.setTransform(1027.1323,257.0854);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#CCCCCC").s().p("ABTAxQgmgQgvgdIgGgEIhQgkQgjgSACgGQADgFAmAKQAkAKAwAUIAIAFQAwAcAhAXQAfAZgCAFQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgIAAgbgNg");
	this.shape_207.setTransform(1027.0789,257.1589);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#CCCCCC").s().p("ABSAxQgkgQgwgeIgGgDQgtgWgigOQgjgSACgGQACgFAmAKQAkAKAxATIAIAFQAwAdAgAYQAfAZgDAFIgDABQgHAAgdgOg");
	this.shape_208.setTransform(1027.0328,257.2138);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#CCCCCC").s().p("ABSAyQglgRgvgeIgGgDQgtgXgigOQgjgSACgFQACgGAmAKQAkAJAxAVIAIAFQAwAdAgAYQAfAagDAEQAAABgBAAQAAAAAAAAQgBAAAAAAQgBAAAAAAQgIAAgcgNg");
	this.shape_209.setTransform(1027.0078,257.2803);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#CCCCCC").s().p("ABSAyQglgSgugfIgGgDQgtgXgjgNQgjgSACgFQADgFAmAJQAkAJAwAVIAJAFQAvAeAgAYQAeAagDAFIgCABQgIAAgcgOg");
	this.shape_210.setTransform(1026.9542,257.3598);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#CCCCCC").s().p("ABRAyQgkgSgugfIgGgDQgtgXgigNQgjgSACgGQACgFAmAJQAkAKAxAUIAIAFQAvAfAgAZQAeAagDAFIgDABQgHAAgdgPg");
	this.shape_211.setTransform(1026.9082,257.4297);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#CCCCCC").s().p("ABRAyQgkgSgtggIgGgDQgsgXgkgNQgjgSACgFQADgFAmAJQAkAKAxATIAIAGQAuAfAgAZQAdAbgDAEIgCABQgHAAgdgPg");
	this.shape_212.setTransform(1026.8584,257.4797);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#CCCCCC").s().p("ABRAyQgjgTgugfIgGgEQgsgYgjgMQgjgSACgFQACgFAmAJQAkAKAxATIAJAGQAuAfAfAaQAdAbgDAFIgCABQgIAAgcgQg");
	this.shape_213.setTransform(1026.8334,257.5538);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#CCCCCC").s().p("ABRAyQgkgTgtggIgFgEQgsgYgkgLQgjgSACgGQADgFAmAJQAkAKAxAUIAIAFQAuAgAfAbQAdAbgDAEIgDABQgHAAgcgQg");
	this.shape_214.setTransform(1026.7882,257.6029);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#CCCCCC").s().p("ABQAzQgjgUgtggIgFgFQgsgYgjgLQgkgSADgFQACgFAmAJQAkAKAyATIAIAGQAtAhAfAaQAcAcgDAEIgCABQgIAAgcgQg");
	this.shape_215.setTransform(1026.7312,257.677);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#CCCCCC").s().p("ABQAzQgjgUgtghIgEgEQgsgZgjgKQgkgSACgGQADgFAmAJQAkAJAxAUIAJAGQAtAiAdAaQAdAcgDAFIgDABQgHAAgcgRg");
	this.shape_216.setTransform(1026.6812,257.7262);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#CCCCCC").s().p("ABQAyQgjgTgtggIgFgEQgsgYgjgLQgkgSACgGQADgFAmAJQAkAJAxAUIAJAGQAtAgAeAbQAeAbgEAEQAAABAAAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgIAAgcgQg");
	this.shape_217.setTransform(1026.7604,257.6189);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#CCCCCC").s().p("ABRAyQgkgTgtgfIgFgFQgtgXgjgLQgkgSADgGQACgFAmAJQAkAJAxAUIAJAGQAuAfAfAaQAeAagEAFIgCABQgIAAgcgPg");
	this.shape_218.setTransform(1026.8352,257.5038);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#CCCCCC").s().p("ABRAxQgkgSgtgfIgGgDQgtgXgjgMQgkgRADgGQACgFAmAJQAkAJAxATIAJAGQAuAeAgAZQAeAbgDAEIgCABQgIAAgdgPg");
	this.shape_219.setTransform(1026.9055,257.3797);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#CCCCCC").s().p("ABSAxQgkgRgvgfIgGgDQgtgXgigMQgkgRACgGQADgFAmAJQAkAJAxATIAIAFQAwAeAfAYQAeAagCAFQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAAAAAQgIAAgcgOg");
	this.shape_220.setTransform(1026.9765,257.2737);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#CCCCCC").s().p("ABSAwQgkgRgvgdIgHgDQgtgXgigMQgkgRACgGQADgFAmAJQAkAJAxATIBYA5QAfAagDAEQAAABAAAAQAAAAgBAAQAAABgBAAQAAAAgBAAQgIAAgcgOg");
	this.shape_221.setTransform(1027.0551,257.1515);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#CCCCCC").s().p("ABTAwQglgQgvgdIgHgDQgtgVgjgOQgkgQADgHQABgFAnAJQAkAJAxATIAIAFQAxAbAgAYQAgAZgDAEQAAABAAAAQgBAAAAAAQAAAAgBAAQgBABAAAAQgJAAgbgNg");
	this.shape_222.setTransform(1027.1261,257.0279);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#CCCCCC").s().p("ABUAvQgmgPgwgcIgGgEQgugUgigOQgkgQACgGQACgGAnAJQAkAJAwATIAJAEQAxAbAhAXQAfAYgCAFQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQgIAAgbgMg");
	this.shape_223.setTransform(1027.1761,256.9042);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#CCCCCC").s().p("ABUAvQgmgPgwgbIgHgEIhQghQgkgRACgGQACgGAnAKQAkAIAwATIAJAEQAxAaAhAXQAhAXgDAFQAAAAAAAAQAAABgBAAQAAAAgBAAQgBAAAAAAQgJAAgbgLg");
	this.shape_224.setTransform(1027.2508,256.7809);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#CCCCCC").s().p("ABUAuQgmgOgxgaIgGgEIhRghQgkgRADgGQABgFAnAJQAkAIAxATIAIAEQAxAZAjAWQAgAWgCAFQAAABAAAAQgBAAAAAAQgBAAAAABQgBAAgBAAQgIAAgcgLg");
	this.shape_225.setTransform(1027.3008,256.6812);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#CCCCCC").s().p("ABVAtQgmgNgygZIgHgEIhQghQgkgRACgGQACgFAnAJQAkAIAwATIAIADQAzAZAiAVQAhAWgCAFQAAAAgBABQAAAAgBAAQAAAAgBAAQgBAAgBAAQgJAAgagKg");
	this.shape_226.setTransform(1027.3726,256.56);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#CCCCCC").s().p("ABVAtQgmgNgygYIgHgDIhRgiQgkgQADgGQABgFAnAIQAkAJAwASIAIAEQAzAXAjAUQAiAVgDAGQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgJAAgbgJg");
	this.shape_227.setTransform(1027.4254,256.437);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#CCCCCC").s().p("ABWAsQgngMgygXIgIgDIhQgiQgkgQACgGQACgFAnAIQAkAJAwASIAIADQAzAXAjATQAiAVgCAFQAAABgBAAQAAAAgBABQAAAAgBAAQgBAAgBAAQgJAAgagJg");
	this.shape_228.setTransform(1027.4753,256.3106);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#CCCCCC").s().p("ABWAsQgngLgygXIgIgDQgvgRgigQQgkgRADgGQABgFAnAIQAkAJAxASIAHADQAzAWAkATQAiAUgCAFQAAACgFAAQgJAAgagIg");
	this.shape_229.setTransform(1027.5224,256.1678);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#CCCCCC").s().p("ABWArQgngKgzgVIgHgEQgvgRgigQQgkgQACgGQACgFAnAIQAkAJAxARIAGADQA0AVAkASQAjAUgCAFQgBABgFAAQgJAAgagHg");
	this.shape_230.setTransform(1027.5724,256.0455);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#CCCCCC").s().p("ABXAqQgngJg0gVIgIgDQgvgQgigRQgkgQADgGQABgFAnAIQAkAJAxARIAHADQA0AUAkARQAjATgCAFQAAACgFAAQgKAAgZgHg");
	this.shape_231.setTransform(1027.62,255.9234);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#CCCCCC").s().p("ABXApQgngJg0gTIgIgDQgvgQgigRQgkgQACgGQACgFAnAIQAkAIAwASIAHACQA0AUAlAQQAkATgCAFQgBACgFAAQgKAAgZgHg");
	this.shape_232.setTransform(1027.6722,255.8014);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#CCCCCC").s().p("ABXApQgngIg0gTIgIgCQgwgQgigRQgkgRADgGQABgFAnAIQAkAJAxARIAGADQA1ARAlAQQAkASgCAFQAAADgHAAQgJAAgZgGg");
	this.shape_233.setTransform(1027.7199,255.6582);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#CCCCCC").s().p("ABYAoQgngHg1gRIgIgDQgwgPgigSQgkgQADgGQABgFAnAIQAkAIAxARIAGADQA1AQAlAQQAkARgBAFQgBACgGAAQgKAAgYgFg");
	this.shape_234.setTransform(1027.7449,255.5369);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#CCCCCC").s().p("ABYAoQgngIg1gQIgJgCQgwgPghgSQgkgQACgGQACgFAnAIQAkAIAwARIAGACQA2AQAlAPQAkAQgBAFQgBADgIAAQgKAAgWgEg");
	this.shape_235.setTransform(1027.7932,255.4122);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#CCCCCC").s().p("ABZAnQgpgGg0gPIgJgDQgwgPgigRQgkgRADgGQABgFAnAIQAkAJAwARIAGABQA2APAmAOQAkAQgBAFQAAADgJAAQgKAAgVgEg");
	this.shape_236.setTransform(1027.8182,255.2799);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#CCCCCC").s().p("ABZAmQgogFg2gPIgIgCQgwgPgigRQgkgRACgGQACgFAnAIQAkAJAwAQIAGACQA2AOAmANQAlAPgBAFQgBADgKAAQgKAAgUgDg");
	this.shape_237.setTransform(1027.8682,255.1538);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#CCCCCC").s().p("ABZAmQgngFg2gNIgJgCQgwgOgigTQgkgQACgGQACgFAnAIQAkAIAwARIAFABQA3ANAmAMQAlAPgBAFQgBADgLAAQgKAAgTgCg");
	this.shape_238.setTransform(1027.8932,255.0229);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#CCCCCC").s().p("ABZAmQgogFg2gOIgIgCQgwgPgigRQgkgRACgGQACgFAnAIQAkAJAwAQIAGACQA2ANAmANQAlAOgBAGQAAADgLAAQgKAAgUgDg");
	this.shape_239.setTransform(1027.8698,255.0663);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#CCCCCC").s().p("ABZAmQgogFg2gOIgIgDQgwgOgigSQgkgQACgGQACgFAnAIQAkAIAwARIAGABQA2AOAmANQAlAPgBAFQgBADgJAAQgLAAgUgDg");
	this.shape_240.setTransform(1027.8698,255.1104);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#CCCCCC").s().p("ABZAmQgngGg2gOIgJgCQgwgOgigSQgkgRADgFQABgGAnAIQAkAJAwAQIAGACQA2AOAmANQAlAPgBAGQgBADgJAAQgKAAgVgEg");
	this.shape_241.setTransform(1027.8448,255.1574);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#CCCCCC").s().p("ABZAmQgogGg1gOIgJgDQgwgPgigRQgkgQADgGQABgGAnAJQAkAIAwARIAGABQA2AOAmAOQAlAQgBAFQgBADgJAAQgKAAgVgEg");
	this.shape_242.setTransform(1027.8448,255.2019);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#CCCCCC").s().p("ABZAnQgogGg1gPIgJgDQgwgPgigRQgkgQADgGQABgGAnAJQAkAIAwARIAHABQA1APAmAOQAlAPgCAGQAAACgIAAQgKAAgWgDg");
	this.shape_243.setTransform(1027.822,255.2469);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#CCCCCC").s().p("ABYAnQgngGg1gQIgJgCQgwgPgigRQgkgRADgFQABgGAnAIQAkAIAwARIAHACQA2APAlAOQAkAQgBAGQAAACgIAAQgLAAgWgEg");
	this.shape_244.setTransform(1027.8182,255.2969);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#CCCCCC").s().p("ABZAnQgogGg1gQIgIgDQgwgOgigSQgkgQACgGQACgGAnAJQAjAHAxARIAGADQA2APAlAOQAlARgCAFQgBACgIAAQgKAAgVgEg");
	this.shape_245.setTransform(1027.797,255.3342);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#CCCCCC").s().p("ABYAnQgngGg1gRIgIgCQgwgPgigRQgkgRACgFQACgGAnAIQAjAIAxARIAGACQA2AQAlAPQAlAQgCAFQgBADgHAAQgKAAgXgFg");
	this.shape_246.setTransform(1027.797,255.3794);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#CCCCCC").s().p("ABYAoQgngIg1gQIgIgDQgwgOgigSQgkgQACgGQACgGAnAJQAjAHAxARIAGADQA2APAlAQQAkAQgBAGQgBACgHAAQgKAAgXgEg");
	this.shape_247.setTransform(1027.77,255.4294);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#CCCCCC").s().p("ABYAoQgogIg0gRIgIgCQgwgQgigQQgkgRACgFQACgGAnAIQAjAIAxARIAHACQA1ARAlAPQAkARgBAFQgBADgHAAQgKAAgXgFg");
	this.shape_248.setTransform(1027.77,255.4629);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#CCCCCC").s().p("ABYAoQgngIg1gRIgIgDQgvgPgigRQglgQADgGQABgGAnAJQAkAHAxARIAGADQA2ARAkAPQAkASgBAFQgBACgGAAQgKAAgYgFg");
	this.shape_249.setTransform(1027.745,255.5089);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#CCCCCC").s().p("ABYAoQgogIg0gSIgIgDQgvgOgigRQglgRADgFQABgFAnAHQAkAIAxARIAGACQA2ARAkARQAkARgBAFQgBACgHAAQgKAAgXgFg");
	this.shape_250.setTransform(1027.745,255.583);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#CCCCCC").s().p("ABYAoQgogIg0gSIgIgDQgvgQgigQQglgQADgGQABgFAnAIQAkAHAxARIAGADQA2ASAkAQQAkARgCAGQAAACgGAAQgKAAgYgGg");
	this.shape_251.setTransform(1027.72,255.6293);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#CCCCCC").s().p("ABYAoQgogIg0gTIgIgDQgvgPgigQQgkgRACgFQACgFAnAHQAjAIAxARIAHACIBaAjQAjASgCAFQgBACgFAAQgKAAgYgGg");
	this.shape_252.setTransform(1027.6973,255.6758);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#CCCCCC").s().p("ABXApQgngJg0gTIgIgDQgvgQgigQQgkgQACgGQACgFAnAIQAjAHAxARIAHADQA1ASAkARQAkASgCAGQgBACgFAAQgKAAgZgGg");
	this.shape_253.setTransform(1027.695,255.7258);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#CCCCCC").s().p("ABXApQgngJg0gUIgIgDQgvgQgigPQgkgRACgFQACgFAnAHQAjAIAyARIAGACIBZAkQAkATgCAFQgBACgFAAQgKAAgZgGg");
	this.shape_254.setTransform(1027.6723,255.7726);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#CCCCCC").s().p("ABXApQgngJgzgUIgIgDQgvgQgigQQglgQADgGQABgFAnAIQAkAHAxARIAHADQA0ATAlASQAiASgBAFQgBADgGAAQgJAAgZgHg");
	this.shape_255.setTransform(1027.6451,255.8091);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#CCCCCC").s().p("ABXApQgngJg0gVIgHgCQgvgQgigQQglgQADgGQABgFAnAIQAkAHAxARIAHADQA0AUAkARQAkATgCAFQgBACgFAAQgKAAgZgHg");
	this.shape_256.setTransform(1027.6473,255.8445);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#CCCCCC").s().p("ABXAqQgngLg0gUIgHgDQgvgQgigPQglgRADgFQABgFAnAHQAkAIAxARIAHADQA0AUAkARQAjAUgCAFQAAABgFAAQgKAAgZgGg");
	this.shape_257.setTransform(1027.6201,255.8945);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#CCCCCC").s().p("ABWAqQgmgLgzgVIgIgDQgvgQgigPQglgQADgGQACgFAnAIQAjAHAxARIAHADQA0AUAkATQAjATgCAFQgBACgEAAQgKAAgagHg");
	this.shape_258.setTransform(1027.6002,255.9417);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#CCCCCC").s().p("ABXAqQgngLgzgVIgIgDQgvgQgigPQgkgRACgFQACgFAnAHQAjAIAyARIAHADQA0AVAjASQAjATgCAGQgBABgEAAQgJAAgagHg");
	this.shape_259.setTransform(1027.5725,255.989);
	this.shape_259._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_196}]}).to({state:[{t:this.shape_197}]},1).to({state:[{t:this.shape_198}]},1).to({state:[{t:this.shape_199}]},1).to({state:[{t:this.shape_200}]},1).to({state:[{t:this.shape_201}]},1).to({state:[{t:this.shape_202}]},1).to({state:[{t:this.shape_203}]},1).to({state:[{t:this.shape_204}]},1).to({state:[{t:this.shape_205}]},1).to({state:[{t:this.shape_206}]},1).to({state:[{t:this.shape_207}]},1).to({state:[{t:this.shape_208}]},1).to({state:[{t:this.shape_209}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_211}]},1).to({state:[{t:this.shape_212}]},1).to({state:[{t:this.shape_213}]},1).to({state:[{t:this.shape_214}]},1).to({state:[{t:this.shape_215}]},1).to({state:[{t:this.shape_216}]},1).to({state:[{t:this.shape_217}]},1).to({state:[{t:this.shape_218}]},1).to({state:[{t:this.shape_219}]},1).to({state:[{t:this.shape_220}]},1).to({state:[{t:this.shape_221}]},1).to({state:[{t:this.shape_222}]},1).to({state:[{t:this.shape_223}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_225}]},1).to({state:[{t:this.shape_226}]},1).to({state:[{t:this.shape_227}]},1).to({state:[{t:this.shape_228}]},1).to({state:[{t:this.shape_229}]},1).to({state:[{t:this.shape_230}]},1).to({state:[{t:this.shape_231}]},1).to({state:[{t:this.shape_232}]},1).to({state:[{t:this.shape_233}]},1).to({state:[{t:this.shape_234}]},1).to({state:[{t:this.shape_235}]},1).to({state:[{t:this.shape_236}]},1).to({state:[{t:this.shape_237}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_239}]},1).to({state:[{t:this.shape_240}]},1).to({state:[{t:this.shape_241}]},1).to({state:[{t:this.shape_242}]},1).to({state:[{t:this.shape_243}]},1).to({state:[{t:this.shape_244}]},1).to({state:[{t:this.shape_245}]},1).to({state:[{t:this.shape_246}]},1).to({state:[{t:this.shape_247}]},1).to({state:[{t:this.shape_248}]},1).to({state:[{t:this.shape_249}]},1).to({state:[{t:this.shape_250}]},1).to({state:[{t:this.shape_251}]},1).to({state:[{t:this.shape_252}]},1).to({state:[{t:this.shape_253}]},1).to({state:[{t:this.shape_254}]},1).to({state:[{t:this.shape_255}]},1).to({state:[{t:this.shape_256}]},1).to({state:[{t:this.shape_257}]},1).to({state:[{t:this.shape_258}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).to({state:[{t:this.shape_259}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_259).wait(63).to({_off:false},0).wait(27));

	// ноги
	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#221812").s().p("Ai3ERQhLhxAAigQAAifBLhxQBNhxBqAAQBsAABLBxQBMBxAACfQAACghMBxQhLBxhsAAQhqAAhNhxg");
	this.shape_260.setTransform(1000.6373,444.0861,1,1,0,-7.5229,172.4771);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#221812").s().p("Ai3ERQhLhxAAigQAAifBLhxQBNhxBqAAQBsAABLBxQBMBxAACfQAACghMBxQhLBxhsAAQhqAAhNhxg");
	this.shape_261.setTransform(942.3242,436.4197,1,1,22.4734);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_261},{t:this.shape_260}]}).wait(90));

	// рука_левая
	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#794F3E").s().p("ABtEZQh6gNh5hcIgRgOQhqhXgqhrQguh0A4hJQA5hKB8AOQA9AHAfA/QAlA1A1A3IABABQA8AuBHAQQBAAZAfAwQAtB1g4BIQgvA+hfAAQgSAAgVgDg");
	this.shape_262.setTransform(930.9826,343.5575);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#794F3E").s().p("ABsEaQh6gNh6hcIgSgOQhphYgphuQgsh1A6hIQA5hIB8AQQA9AHAeA/QAkA2A0A4QA7AuBIAPQA/AYAfAwQAuB1g4BJQgvA9hgAAQgSAAgUgCg");
	this.shape_263.setTransform(930.7209,343.6924);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#794F3E").s().p("ABrEbQh6gOh8hcIgRgOQhphYgnhxQgqh1A6hHQA7hIB7ASQA+AIAbA/QAjA3AzA3IAAABQA8AvBGANQBAAYAeAvQAvB1g4BJQgvA+hfAAQgSAAgVgCg");
	this.shape_264.setTransform(930.4521,343.8381);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#794F3E").s().p("ABrEbQh7gMh9heIgRgOQhohZgmhzQgoh2A7hGQA8hHB7AUQA9AKAaA/QAhA2AzA4IAAAAQA7AwBHANQA/AWAeAvQAvB1g4BJQgvA+hgAAQgSAAgTgCg");
	this.shape_265.setTransform(930.1846,343.9745);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#794F3E").s().p("ABqEcQh7gMh+heIgRgOQhnhaglh1Qgmh3A8hFQA9hGB7AVQA9ALAYA/QAgA3AyA4QA7AwBGAMQA+AWAfAvQAuB1g3BJQgvA+hhAAQgRAAgTgCg");
	this.shape_266.setTransform(929.8982,344.0861);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#794F3E").s().p("ABpEcQh7gMh/heIgRgOQhnhbgjh3Qgkh4A9hEQA+hFB7AYQA9ALAVA/QAfA3AxA5IAAAAQA6AwBGALQA+AWAfAuQAvB1g3BIQgvA/hhAAQgRAAgTgCg");
	this.shape_267.setTransform(929.6354,344.2189);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#794F3E").s().p("ABnEdQh6gMiBhfIgRgOQhmhbghh6Qgjh4A/hDQA/hEB6AZQA9ANAUA/QAcA3AxA5IAAAAQA6AxBGAKQA+AUAeAuQAwB1g4BJQgvA/hhAAQgRAAgTgCg");
	this.shape_268.setTransform(929.3567,344.3488);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#794F3E").s().p("ABnEdQh7gMiChfIgRgOQhlhcggh8Qghh5BAhCQBAhDB6AbQA8AOASA/QAcA3AwA5QA6AxBEAJQA+AVAfAtQAwB1g4BJQgvA/hhAAQgRAAgSgCg");
	this.shape_269.setTransform(929.0767,344.4567);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#794F3E").s().p("ABmEeQh7gLiDhgIgRgPQhlhdgeh+Qgeh5BAhBQBBhCB6AdQA8APAQA/QAaA3AvA5QA6AxBEAIQA+AUAfAtQAvB1g3BJQguBAhiAAQgRAAgSgCg");
	this.shape_270.setTransform(928.786,344.5654);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#794F3E").s().p("ABlEfQh7gLiEhhIgRgPQhkhdgciBQgdh5BBhAQBChBB5AfQA8APAPA/QAYA4AvA5QA5AyBEAHQA9ATAfAtQAwBzg3BKQgvBAhjAAQgQAAgRgBg");
	this.shape_271.setTransform(928.4985,344.6827);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#794F3E").s().p("ABkEfQh8gLiFhhIgQgPQhkhdgaiEQgbh5BChAQBDg/B5AgQA7AQANBAQAXA3AuA6IAAAAQA4AyBEAGQA9ASAfAtQAwBzg2BKQgvBBhjAAQgQAAgRgCg");
	this.shape_272.setTransform(928.2091,344.7826);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#794F3E").s().p("ABjEfQh8gKiGhiIgQgPQhjhegZiFQgZh6BDg/QBFg/B3AjQA8ARAKA/QAWA4AtA6QA5AyBDAFQA9ARAfAtQAxBzg3BKQgvBBhjAAQgQAAgRgCg");
	this.shape_273.setTransform(927.9297,344.8578);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#794F3E").s().p("ABiEgQh8gLiHhhIgQgQQhihfgXiHQgYh6BFg9QBFg/B3AlQA8ASAHA/QAWA4ArA6IABAAQA3AyBEAFQA8AQAfAsQAxBzg2BLQgwBBhjAAIgggCg");
	this.shape_274.setTransform(927.6252,344.9502);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#794F3E").s().p("ABhEhQh8gLiJhjIgPgPQhihfgViKQgVh7BFg8QBGg8B3AmQA7ATAGA/QAUA4ArA6QA3AzBDADQA9APAfAsQAxB0g3BKQgvBBhlAAIgegBg");
	this.shape_275.setTransform(927.3309,345.0467);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#794F3E").s().p("ABgEhQh8gKiKhkIgPgPQhhhggTiMQgUh7BGg7QBIg8B1ApQA6AUAFA+QATA4AqA6IAAABQA3AzBDACQA8AOAfAsQAyBzg3BLQgvBBhlAAIgegBg");
	this.shape_276.setTransform(927.032,345.1043);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#794F3E").s().p("ABfEhQh8gJiLhlIgQgPQhghggRiOQgSh7BIg7QBIg6B1AqQA5AVAEA+QARA4ApA6IAAABQA3AzBDABQA8AOAfArQAxB0g2BKQgvBChkAAIgfgCg");
	this.shape_277.setTransform(926.7277,345.1814);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#794F3E").s().p("ABeEiQh8gKiMhlIgQgPQhfhhgPiQQgQh8BIg5QBJg5B1AsQA5AWABA+QAPA4ApA6IABAAQA2A0BCAAQA8ANAfArQAyBzg2BLQgvBChnAAIgcgBg");
	this.shape_278.setTransform(926.4214,345.2674);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#794F3E").s().p("ABdEiQh8gJiNhmIgQgPQhehigOiSQgOh7BKg4QBJg4B0AtQA5AXAAA+QAOA3AoA7IAAAAQA2A0BCgBQA7ANAgAqQAxBzg1BLQgvBChmAAIgdgBg");
	this.shape_279.setTransform(926.1024,345.3439);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#794F3E").s().p("ABcEiQh7gIiPhnIgPgPQhehigMiUQgMh9BKg2QBLg3BzAvQA5AYgCA+QAMA3AnA7QA2A0BCgCQA7AMAgAqQAxBzg1BLQgvBDhmAAIgdgCg");
	this.shape_280.setTransform(925.7865,345.3756);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#794F3E").s().p("ABbEjQh7gIiQhoIgPgQQhdhigKiWQgKh8BLg2QBLg2BzAyQA4AYgEA+QALA3AmA7IABAAQA1A0BBgDQA7ALAgAqQAyBzg1BLQgvBDhnAAIgcgBg");
	this.shape_281.setTransform(925.4866,345.4244);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#794F3E").s().p("ABaEjQh8gIiRhoIgPgQQhbhjgIiYQgIh8BLg0QBMg1ByAzQA4AZgGA9QAKA4AlA6IABABQA0A1BCgFQA6ALAgApQAzBzg1BLQgvBDhoAAIgbgBg");
	this.shape_282.setTransform(925.1687,345.4773);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#794F3E").s().p("ABZEjQh7gIiShoIgPgQQhbhkgGiZQgGh9BMgzQBNgzBxA0QA4AagIA9QAIA4AlA6IAAAAQA0A2BBgGQA7AKAgApQAzBzg1BLQgvBDhoAAIgbgBg");
	this.shape_283.setTransform(924.8352,345.5277);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#794F3E").s().p("ABYEkQh7gIiUhqIgOgQQhbhjgDicQgFh9BOgyQBNgyBxA3QA2AagJA9QAHA3AkA7IAAAAQA0A2BBgHQA6AJAgApQAzBzg1BKQgvBFhpAAIgZgBg");
	this.shape_284.setTransform(924.5131,345.5762);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#794F3E").s().p("ABXEkQh8gHiUhrIgOgQQhahkgBidQgDh9BOgxQBOgxBwA4QA2AcgLA8QAFA3AkA7IAAAAQAzA2BBgIQA7AIAgApQAzBzg1BLQgvBEhqAAIgYgBg");
	this.shape_285.setTransform(924.201,345.587);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#794F3E").s().p("ABWEkQh7gHiWhrIgOgQQhZhlABifQAAh9BOgvQBPgwBvA6QA2AcgNA8QAEA3AiA6IAAABQAzA2BBgJQA6AIAgAnQA0Bzg1BLQgvBFhqAAIgYgBg");
	this.shape_286.setTransform(923.8625,345.6307);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#794F3E").s().p("ABVEkQh7gHiWhsIgPgQQhXhlACihQACh9BPguQBQgvBuA8QA1AegOA7QACA2AiA7IAAAAQAyA2BBgJQA6AHAgAnQA0Byg1BMQgvBFhrAAIgXgBg");
	this.shape_287.setTransform(923.5341,345.6556);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#794F3E").s().p("ABVEkQh8gGiXhtIgOgQQhXhlAFijQADh9BQgtQBRgtBtA9QA1AegRA7QABA2AhA7IAAAAQAyA3BAgLQA6AGAhAnQA0Byg0BMQgwBFhrAAIgWgBg");
	this.shape_288.setTransform(923.1989,345.6659);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#794F3E").s().p("ABUElQh7gHiZhtIgOgRQhWhlAHilQAGh8BQgsQBRgsBsA/QA1AfgSA6QgBA2AgA7QAyA2BAgLQA6AFAhAnQA0Bzg0BLQgwBFhsAAIgVAAg");
	this.shape_289.setTransform(922.8487,345.6788);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#794F3E").s().p("ABTElQh7gGiZhvIgOgQQhWhmAKimQAHh9BRgqQBTgrBqBBQA0AggUA5QgCA2AgA7QAxA2BAgMQA6AEAgAnQA1Byg0BMQgvBFhsAAIgWAAg");
	this.shape_290.setTransform(922.4963,345.6894);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#794F3E").s().p("ABSElQh7gGiahvIgOgQQhUhnALioQAJh8BSgpQBUgqBoBCQA0AhgVA5QgEA2AfA6IAAABQAwA2BAgNQA6ADAhAnQA1Byg1BLQgvBHhuAAIgTgBg");
	this.shape_291.setTransform(922.1499,345.6875);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#794F3E").s().p("ABRElQh7gGibhwIgOgQQhThnANipQAMh8BSgoQBUgpBnBEQA0AigXA4QgFA2AdA6IABAAQAvA2BBgNQA5ACAhAmQA2Byg1BMQgvBHhtAAIgUgBg");
	this.shape_292.setTransform(921.8057,345.6946);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#794F3E").s().p("ABRElQh8gGichwIgNgRQhThmAQisQANh7BUgnQBUgoBmBGQA0AigZA4QgHA1AdA7QAwA2BAgPQA5ACAiAmQA0BygzBMQgwBHhuAAIgSgBg");
	this.shape_293.setTransform(921.4266,345.6844);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#794F3E").s().p("ABQElQh7gFidhyIgOgQQhRhoASisQAPh8BUglQBVgmBlBHQAzAjgbA3QgIA1AcA6IABAAQAvA3BAgQQA5ABAhAlQA2Byg0BMQgvBHhtAAIgUAAg");
	this.shape_294.setTransform(921.0752,345.6666);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#794F3E").s().p("ABPElQg+gDhWgfQhOgeg3g4IgNgQQhRhoAViuQAQh7BVgkQBVglBlBJQAyAkgdA2QgJA1AbA6IABAAQAuA3BAgRQA5AAAiAlQA2Byg0BMQgvBHhuAAIgTAAg");
	this.shape_295.setTransform(920.7158,345.664);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#794F3E").s().p("ABPElQg+gDhXgfQhPgeg2g5IgNgQQhQhoAXivQATh8BVgiQBVgjBkBKQAyAlgfA1QgKA0AaA6QAuA3BAgSQA5AAAiAkQA2BygzBMQgwBIhvAAIgRAAg");
	this.shape_296.setTransform(920.3463,345.6596);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#794F3E").s().p("ABOElQg+gChXggQhQgeg2g5IgNgRQhOhoAYixQAVh7BWghQBWgiBiBMQAxAlggA2QgMAzAaA6IAAAAQAuA3BAgTQA5gBAiAkQA2BygzBMQgwBIhuAAIgSAAg");
	this.shape_297.setTransform(919.9722,345.6103);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#794F3E").s().p("AjBC4IgOgQQhXhjAJitQAJh8BRgqQBTgqBqBBQA0AhgYA4QgFA1AfA5QAyA0A/gTQA6gCAjAkQA7BvgwBOQgvBQh9AAIgDAAQh6AAihhog");
	this.shape_298.setTransform(922.5088,345.1306);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#794F3E").s().p("AiyDBIgQgPQhehdgHinQgEh9BNgyQBOgyBwA3QA3AbgPA7QACA2AlA2IAAABQA2AxA+gUQA6gCAlAjQBABsgsBQQgsBSh8AGIgRAAQh2AAiZhYg");
	this.shape_299.setTransform(924.8589,344.453);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#794F3E").s().p("AiiDKIgRgOQhmhWgVihQgQh8BHg5QBJg6B1ArQA5AVgFA9QAJA2ApA0IAAABQA6AuA+gVQA7gDAmAjQBFBpgoBSQgoBUh9ALQgQABgRAAQhvAAiQhIg");
	this.shape_300.setTransform(927.0543,343.5922);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#794F3E").s().p("AiRDQIgRgNQhshPgkiZQgch4BChBQBChBB5AfQA7AQADA9QARA1AuAyIAAAAQA9ApA/gUQA7gDAoAiQBJBlgkBUQgkBVh8ARQgZAEgZAAQhpAAiGg7g");
	this.shape_301.setTransform(929.0897,342.5239);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#794F3E").s().p("Ah/DVIgTgMQhyhHgwiPQgoh3A7hGQA7hHB8ATQA9AKALA8QAZAzAyAvQBBAlA+gUQA8gEAqAhQBOBhghBWQggBXh7AWQghAHgkAAQhhAAh5gug");
	this.shape_302.setTransform(931.0037,341.2687);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#794F3E").s().p("AhsDYIgTgKQh4g/g7iGQg1hwA0hMQA0hNB9AHQA+ADAUA7QAfAwA4ArQBDAhA/gUQA9gGArAgQBSBegcBXQgcBYh6AcQgrALgwAAQhXAAhrgjg");
	this.shape_303.setTransform(932.7488,339.8207);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#794F3E").s().p("AhaDaIgUgIQh9g3hEh6QhAhqAshRQAthSB8gGQA+gDAdA4QAmAuA7AnIABAAQBFAcBAgVQA+gHAtAfQBWBagYBYQgZBah4AhQg0APg9AAQhOAAhbgZg");
	this.shape_304.setTransform(934.3949,338.1457);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#794F3E").s().p("AhIDaIgUgHQiBgthNhvQhKhjAjhVQAkhWB8gSQA9gJAlA1QAsApBAAiIAAAAQBIAXBAgWQA/gIAvAeQBaBXgUBYQgUBbh3AnQg+AVhKAAQhDAAhLgRg");
	this.shape_305.setTransform(935.8564,336.3624);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#794F3E").s().p("Ag2DYIgVgFQiEgkhUhiQhThcAahXQAbhZB5gfQA8gPAtAwQAzAlBDAdQBJASBCgXQBAgJAxAcQBeBTgQBZQgRBbh0AsQhJAchZAAQg1AAg7gKg");
	this.shape_306.setTransform(937.177,334.4777);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#794F3E").s().p("AgkDUIgWgEQiHgbhZhUQhchUAShZQARhaB2grQA6gWA0ArQA4AgBGAYIABAAQBKAMBDgYQBCgLAyAaQBiBOgNBbQgMBbhyAyQhSAkhoAAQgoAAgqgFg");
	this.shape_307.setTransform(938.3035,332.5633);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#794F3E").s().p("AgTDOIgWgDQiIgRhehGQhkhKAJhbQAJhcBwg2QA4gbA7AlQA9AZBIASIABAAQBLAHBEgZQBDgOA0AZQBmBLgJBaQgIBchwA2QhbAuh3AAQgaAAgagCg");
	this.shape_308.setTransform(939.2209,330.5993);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#794F3E").s().p("AgDDFIgWgBQiJgGhgg5QhrhAAAhbQgBhcBrhCQA0ggBBAeQBBASBMANIABAAQBKABBGgbQBEgQA2AXQBoBFgEBcQgDBchuA7QhjA4iEAAIgZgBg");
	this.shape_309.setTransform(939.9823,328.5943);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#794F3E").s().p("AjzCcQhxg1gKhcQgJhbBjhLQAxgmBHAXQBEALBOAHQBKgEBHgeQBGgSA3AVQBsBAAABcQABBchsBAQhpBBiQABIgVAAIgSAAQh9AAhbgng");
	this.shape_310.setTransform(940.4841,325.7767);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#794F3E").s().p("AjkC1Qh1gpgThaQgShZBbhVQAtgrBLAOQBHAEBPABQBKgKBIggQBHgVA5ATQBuA8AEBbQAFBchoBFQhmBGiMAFIgWADQgoAEgmAAQhXAAhDgVg");
	this.shape_311.setTransform(940.8031,322.4531);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#794F3E").s().p("AjSDMQh5gdgbhYQgchYBShdQApgvBPAGQBJgEBPgGQBJgPBKgjQBHgZA7ARQBxA3AIBbQAJBchlBJQhjBLiHAKIgWAEQhNAOhBAAQguAAgogHg");
	this.shape_312.setTransform(940.8917,319.3134);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#794F3E").s().p("Ai/DeQh8gRgkhVQgkhVBIhlQBIhkDGAWIABAAQBHgUBLgmQBJgcA8AOQBzAyAMBbQAOBahiBPQhgBPiCAOIgVAGQh3AdhVAAIgSAAg");
	this.shape_313.setTransform(940.771,316.4947);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#794F3E").s().p("AlVCWQgshRA+hrQAfg2BSgNQBLgVBOgSQBFgaBNgpQBJggA+AMQB1AtARBaQAQBbhdBRQhdBUh9ASIgVAHQiAAphWAJQh8gEgthRg");
	this.shape_314.setTransform(940.4318,313.8845);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#794F3E").s().p("AlHCzQg1hMAzhxQAZg4BTgYQBKgcBOgZQBEgeBMguQBKgjA+AJQB4AnAUBaQAWBahaBVQhZBYh5AVIgUAIQh8AzhQAUIgWABQhrAAgvhFg");
	this.shape_315.setTransform(939.8461,311.2918);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#794F3E").s().p("Ak4DOQg8hGAoh3QATg6BTghQBIgkBMggQBBgiBNgyQBKgnBAAGQB5AhAZBZQAZBZhWBaQhUBbh2AYIgTAJQh3A8hJAeQgcAFgYAAQhUAAgug3g");
	this.shape_316.setTransform(939.0488,308.835);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#794F3E").s().p("AkmDnQhDg/Ach7QANg7BRgrQBHgtBIglIABAAQA+gnBNg2QBKgsBBAEQB7AcAcBXQAeBYhSBdQhQBfhyAaIgSALQhzBDg/AoQgoALgjAAQhDAAgsgrg");
	this.shape_317.setTransform(938.013,306.4954);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#794F3E").s().p("AkRD+QhJg5APh8QAHg9BPg0QBDg0BGgsICIhmQBKgwBCAAQB8AXAgBVQAhBXhNBhQhLBjhvAbIgRAMQhsBLg2AwQgyAUgrAAQg2AAgpghg");
	this.shape_318.setTransform(936.7164,304.2705);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#794F3E").s().p("Aj6EUQhOgyADh9QABg+BLg9QA/g8BDgxQA3gvBNhAQBJg1BDgDQB8ARAkBUQAmBVhJBmQgkAxgrARQgtAYg2AnIgQANQhmBSgrA3Qg7AegxAAQgsAAglgXg");
	this.shape_319.setTransform(935.1558,302.1987);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#794F3E").s().p("AjgEmQhTgpgJh9QgFg+BGhGQA6hEA/g2IAAAAQAzgyBOhFQBHg6BDgGQB9ALAoBSQApBUhEBoQghA0grAPQgrAZgzApIgPAPQgwAsgPAlQgYAlgoAfQhAApg4AAQgjAAgggQg");
	this.shape_320.setTransform(933.3677,300.2592);
	this.shape_320._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_262}]}).to({state:[{t:this.shape_263}]},1).to({state:[{t:this.shape_264}]},1).to({state:[{t:this.shape_265}]},1).to({state:[{t:this.shape_266}]},1).to({state:[{t:this.shape_267}]},1).to({state:[{t:this.shape_268}]},1).to({state:[{t:this.shape_269}]},1).to({state:[{t:this.shape_270}]},1).to({state:[{t:this.shape_271}]},1).to({state:[{t:this.shape_272}]},1).to({state:[{t:this.shape_273}]},1).to({state:[{t:this.shape_274}]},1).to({state:[{t:this.shape_275}]},1).to({state:[{t:this.shape_276}]},1).to({state:[{t:this.shape_277}]},1).to({state:[{t:this.shape_278}]},1).to({state:[{t:this.shape_279}]},1).to({state:[{t:this.shape_280}]},1).to({state:[{t:this.shape_281}]},1).to({state:[{t:this.shape_282}]},1).to({state:[{t:this.shape_283}]},1).to({state:[{t:this.shape_284}]},1).to({state:[{t:this.shape_285}]},1).to({state:[{t:this.shape_286}]},1).to({state:[{t:this.shape_287}]},1).to({state:[{t:this.shape_288}]},1).to({state:[{t:this.shape_289}]},1).to({state:[{t:this.shape_290}]},1).to({state:[{t:this.shape_291}]},1).to({state:[{t:this.shape_292}]},1).to({state:[{t:this.shape_293}]},1).to({state:[{t:this.shape_294}]},1).to({state:[{t:this.shape_295}]},1).to({state:[{t:this.shape_296}]},1).to({state:[{t:this.shape_297}]},1).to({state:[{t:this.shape_298}]},1).to({state:[{t:this.shape_299}]},1).to({state:[{t:this.shape_300}]},1).to({state:[{t:this.shape_301}]},1).to({state:[{t:this.shape_302}]},1).to({state:[{t:this.shape_303}]},1).to({state:[{t:this.shape_304}]},1).to({state:[{t:this.shape_305}]},1).to({state:[{t:this.shape_306}]},1).to({state:[{t:this.shape_307}]},1).to({state:[{t:this.shape_308}]},1).to({state:[{t:this.shape_309}]},1).to({state:[{t:this.shape_310}]},1).to({state:[{t:this.shape_311}]},1).to({state:[{t:this.shape_312}]},1).to({state:[{t:this.shape_313}]},1).to({state:[{t:this.shape_314}]},1).to({state:[{t:this.shape_315}]},1).to({state:[{t:this.shape_316}]},1).to({state:[{t:this.shape_317}]},1).to({state:[{t:this.shape_318}]},1).to({state:[{t:this.shape_319}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).to({state:[{t:this.shape_320}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_320).wait(58).to({_off:false},0).wait(32));

	// рука_правая
	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#794F3E").s().p("AiyDyQh7gTgkhVQgjhVBLhkQAlgyBJADQBEgIBLgSQBDgdAugzQAygpA3gFIAFABQB8ATAjBVQAjBWhKBjQhKBliLA6Qg3AWgzAMQgvAKguAAQghAAgggFg");
	this.shape_321.setTransform(1037.8417,353.9354);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#794F3E").s().p("AiwDzQh8gSgjhWQgjhUBKhlQAlgyBJADQBEgHBLgTQBDgdArgzQAwgqA2gGIAFABQB9AQAkBVQAlBVhIBkQhIBniMA9Qg2AWg0AMQgxAKguAAQggAAgfgFg");
	this.shape_322.setTransform(1038.1382,354.2191);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#794F3E").s().p("AiuD1Qh8gSgkhVQgjhUBJhlQAlgyBKACQBEgIBLgTQBDgdAog0QAtgrA2gHIAFABQB8AOAnBTQAnBUhHBnQhFBoiMBAQg2AYg1ALQgyALgwAAQgeAAgegFg");
	this.shape_323.setTransform(1038.4524,354.5742);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#794F3E").s().p("AisD3Qh7gSglhVQgkhUBKhlQAlgyBJACQBEgIBLgTQBDgdAlg2QArgrA1gIIAFAAQB9AMAoBTQApBThFBoQhDBqiMBCQg1AZg3ALQgyALgwAAQgeAAgegEg");
	this.shape_324.setTransform(1038.7606,354.8992);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#794F3E").s().p("AipD4Qh8gRglhVQgkhUBJhmQAlgyBJACQBEgIBLgUQBDgdAig1QApgsA0gJIAFAAQB+AKApBQQAqBThBBpQhCBriLBGQg2Aag3ALQg0ALgyAAQgcAAgcgEg");
	this.shape_325.setTransform(1039.076,355.2184);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#794F3E").s().p("AinD5Qh8gRglhUQgkhUBIhmQAlgyBJACQBEgJBLgUQBDgdAfg2QAmgtA0gKIAFAAQB9AHAsBQQAsBShABqQg/BsiLBKQg1Aag5ALQg0ANgyAAQgcAAgcgFg");
	this.shape_326.setTransform(1039.4264,355.5517);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#794F3E").s().p("AikD7Qh9gPglhVQgkhUBIhmQAkgzBJACQBEgJBLgUQBDgeAbg3QAlgsAzgMIAFAAQB9AEAtBQQAuBQg9BsQg9BuiKBNQg1Aag7AMQg0AMgyAAQgcAAgbgEg");
	this.shape_327.setTransform(1039.7702,355.8869);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#794F3E").s().p("AiiD9Qh8gRglhUQgmhUBIhmQAkgyBKABQBEgJBKgUQBDgeAZg3QAigtAygNIAFAAQB+ABAuBPQAwBPg7BuQg7BuiKBRQg0Abg8AMQg2AMgzAAQgbAAgagDg");
	this.shape_328.setTransform(1040.0921,356.1724);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#794F3E").s().p("AifD+Qh9gPglhUQgmhUBHhmQAkgzBJABQBEgKBLgUQBDgfAVg3QAggtAxgOIAFAAQB+gCAwBOQAyBOg5BuQg4BxiJBTQg1Acg9AMQg2ANg1AAQgZAAgZgDg");
	this.shape_329.setTransform(1040.466,356.5292);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#794F3E").s().p("AidEAQh8gPgmhUQgmhUBHhmQAjgzBKAAQBEgKBKgVQBDgeASg3QAeguAwgPIAFAAQB+gFAyBNQAzBNg3BwQg1BxiJBXQgzAchAANQg3AOg1AAQgZAAgYgDg");
	this.shape_330.setTransform(1040.8203,356.8296);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#794F3E").s().p("AiaEBQh8gNgnhVQgnhTBHhnQAkgzBJAAQBEgKBKgVQBDgfAPg3QAbgvAvgQIAGAAQB8gHA1BLQA0BMgzByQgzBxiIBbQgzAdhBANQg3AOg1AAQgZAAgYgDg");
	this.shape_331.setTransform(1041.2088,357.1495);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#794F3E").s().p("AiYECQh8gNgnhUQgnhTBHhoQAjgzBJAAQBEgKBKgWQBDgfAMg3QAZgvAugRIAGAAQB8gKA2BKQA2BLgxBzQgxBziHBdQgzAehCAOQg3AOg3AAQgXAAgYgDg");
	this.shape_332.setTransform(1041.571,357.4082);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#794F3E").s().p("AiUEEQh9gNgnhTQgnhTBFhoQAjg0BJAAQBEgLBKgWQBDgfAJg3QAWgvAugSIAFgBQB9gMA3BJQA4BJgvB0QguB0iGBhQgyAfhEANQg6AQg4AAQgVAAgVgDg");
	this.shape_333.setTransform(1041.984,357.7006);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#794F3E").s().p("AiSEGQh9gNgnhTQgnhTBEhoQAjg0BJAAQBEgLBKgXQBCggAHg3QAUguAsgUIAGAAQB8gPA5BHQA6BJgtB1QgsB1iEBkQgyAfhFAOQg6AQg4AAQgWAAgVgCg");
	this.shape_334.setTransform(1042.3835,357.9884);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#794F3E").s().p("AiPEHQh9gMgohTQgnhSBEhpQAigzBKgBQBDgMBKgXQBCggADg3QASguAsgVIAFgBQB8gRA7BGQA6BIgpB1QgpB2iEBnQgxAghGAPQg7AQg5AAQgUAAgVgCg");
	this.shape_335.setTransform(1042.7724,358.2406);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#794F3E").s().p("AiMEIQh9gLgohTQgphSBFhpQAig0BJgBQBEgMBKgXQBCggAAg3QAPguArgWIAFgBQB8gUA7BFQA9BGgnB3QgmB2iDBrQgxAghIAQQg6AQg6AAQgUAAgUgCg");
	this.shape_336.setTransform(1043.1738,358.4789);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#794F3E").s().p("AiJEKQh9gKgphTQgohTBDhoQAig1BJgBQBEgMBKgYQBCghgDg2QANguApgXIAFgBQB7gXA+BEQA+BEgkB4QgjB3iCBuQgwAhhJAQQg9ASg7AAQgSAAgTgCg");
	this.shape_337.setTransform(1043.5802,358.7485);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#794F3E").s().p("AiHELQh8gKgqhSQgphSBDhqQAig0BJgCQBEgMBKgYQBBgigGg1QALguApgXIAFgCQB6gaA/BCQBABEgiB4QghB5iABxQgwAghKASQg+ASg7AAQgSAAgSgCg");
	this.shape_338.setTransform(1044.0116,358.95);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#794F3E").s().p("AiDENQh9gKgqhSQgqhSBDhqQAig0BJgCQBEgNBJgYQBCgigKg1QAJguAngYIAFgCQB7gcBABBQBBBCgfB4QgeB6h/B0QgvAihMASQg+ASg9AAIghgBg");
	this.shape_339.setTransform(1044.4273,359.1611);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#794F3E").s().p("AiBEOQh9gJgqhSQgphSBChqQAhg0BJgDQBEgNBJgYQBCgigMg0QAGguAmgZIAFgCQB6gfBBA/QBDBBgdB6QgbB5h+B3QgvAjhMATQhAASg+AAIgfgBg");
	this.shape_340.setTransform(1044.8488,359.3388);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#794F3E").s().p("Ah+EQQh9gIgqhTQgqhRBBhqQAhg1BKgDQBDgOBJgYQBCgigQg0QAEguAmgaIAFgBQB4gjBDA/QBFA/gaB6QgaB6h7B7QgvAihNAUQhBAUg/AAIgdgBg");
	this.shape_341.setTransform(1045.2872,359.5377);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#794F3E").s().p("Ah7EQQh9gIgrhSQgqhRBBhqQAhg1BJgDQBDgOBKgZQBBgigSgzQACgtAkgbIAFgCQB3gkBFA8QBFA+gXB6QgXB7h6B9QguAkhPAUQhAAVg+AAIgegCg");
	this.shape_342.setTransform(1045.6904,359.7116);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#794F3E").s().p("Ah5ESQh9gIgrhRQgqhRBAhrQAhg1BJgEQBDgNBJgaQBBgjgVgyQAAgtAjgbIAFgCQB2gnBGA7QBHA8gUB7QgUB7h5CBQgtAkhRAVQhAAVhAAAIgcgBg");
	this.shape_343.setTransform(1046.152,359.8736);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#794F3E").s().p("Ah2ETQh9gHgrhSQgshRBBhrQAgg1BKgEQBDgOBJgZQBBgjgYgyQgDgsAigcIAFgCQB2gpBHA5QBIA6gSB8QgRB7h3CEQgtAlhSAVQhBAVhBAAIgaAAg");
	this.shape_344.setTransform(1046.554,360.0333);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#794F3E").s().p("AhzEUQh9gGgshSQgrhRBAhrQAgg1BJgEQBEgPBJgaQBAgjgbgwQgFgsAhgdIAFgCQB1gsBIA4QBJA5gPB8QgPB7h1CHQgsAlhTAXQhDAWhCAAIgXgBg");
	this.shape_345.setTransform(1046.9977,360.1658);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#794F3E").s().p("AhxEVQh9gGgshRQgrhRA/hsQAgg1BJgEQBEgPBJgaQBAgjgegwQgHgrAggeIAEgCQB1guBJA2QBLA4gNB8QgMB8h0CJQgsAmhUAXQhCAWhBAAIgZAAg");
	this.shape_346.setTransform(1047.4373,360.2994);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#794F3E").s().p("AhuEWQh9gGgshRQgshRA/hsQAgg0BJgFQBDgPBJgaQBAgkggguQgKgrAegfIAFgCQBzgxBLA1QBLA2gKB8QgJB9hyCMQgrAmhVAZQhFAWhEAAIgTAAg");
	this.shape_347.setTransform(1047.8792,360.4124);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#794F3E").s().p("AhrEWQh+gFgshRQgshQA+htQAgg0BJgFQBEgQBIgaQBBgkgkgtQgMgqAegfIAEgDQBzgzBLA0QBNA0gIB9QgGB7hxCQQgqAnhXAZQhFAXhCAAIgUgBg");
	this.shape_348.setTransform(1048.2996,360.5074);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#794F3E").s().p("AhpEXQh9gEgthRQgthQA/htQAfg1BJgFQBDgPBJgbQBAgkgmgtQgNgpAbggIAFgCQBxg1BNAxQBNAzgFB8QgDB9hvCSQgqAnhXAaQhGAYhEAAIgSgBg");
	this.shape_349.setTransform(1048.7527,360.6252);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#794F3E").s().p("AhqEYQh9gEgthRQgthQA+htQAfg1BJgFQBDgQBJgbQBAglgjgtQgMgqAdgfIAFgDQBygzBMAzQBMA0gGB8QgGB9hvCPQgrAnhWAaQhHAYhFAAIgQAAg");
	this.shape_350.setTransform(1048.4336,360.5965);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#794F3E").s().p("AhqEYQh+gEgthQQgthQA9huQAfg1BJgFQBDgQBJgcQBAgkghgvQgJgqAegfIAFgCQBzgyBLA0QBMA1gJB9QgIB7hxCOQgqAnhVAZQhIAZhGAAIgNAAg");
	this.shape_351.setTransform(1048.0969,360.5851);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#794F3E").s().p("AhsEXQh9gDguhRQgthPA9huQAfg1BJgGQBDgQBJgbQBAglgegvQgHgsAfgeIAFgCQB0gvBKA1QBLA3gLB8QgLB7hxCLQgsAnhTAZQhHAYhHAAIgNAAg");
	this.shape_352.setTransform(1047.7196,360.5311);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#794F3E").s().p("AhuEXQh9gEguhQQgthQA+htQAfg1BJgGQBDgQBIgcQBAgkgagxQgFgsAggdIAFgCQB1guBJA3QBJA5gNB7QgNB9hzCHQgsAmhRAYQhIAZhHAAIgNAAg");
	this.shape_353.setTransform(1047.297,360.4306);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#794F3E").s().p("AhxEWQh9gEgthRQgthPA9huQAfg1BKgFQBDgQBIgbQBAglgXgxQgCgtAigdIAFgCQB2gqBHA5QBIA6gQB7QgQB7h1CFQgsAmhQAXQhHAYhFAAIgQAAg");
	this.shape_354.setTransform(1046.8031,360.2823);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#794F3E").s().p("Ah0EUQh9gEgthRQgshQA+htQAfg1BJgFQBEgQBIgaQBBglgUgyQAAgtAjgcIAFgCQB3gnBGA6QBHA8gTB7QgUB7h2CBQgtAlhPAWQhGAYhEAAIgSgBg");
	this.shape_355.setTransform(1046.2885,360.1114);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#794F3E").s().p("Ah4ESQh9gGgthRQgshRBAhrQAgg1BJgFQBDgOBJgbQBBgjgQg0QADgtAlgbIAFgCQB4gkBEA9QBFA9gXB7QgXB6h5B9QguAkhOAVQhDAXhCAAIgWgBg");
	this.shape_356.setTransform(1045.6636,359.8612);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#794F3E").s().p("Ah+EQQh9gIgrhRQgrhSBBhqQAhg1BJgEQBEgNBJgaQBBgigMg1QAGguAmgZIAFgCQB6gfBCA+QBDBAgcB6QgbB6h8B4QguAjhNATQhAAVhAAAIgcgBg");
	this.shape_357.setTransform(1044.9821,359.4968);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#794F3E").s().p("AiFEMQh8gJgqhTQgphSBDhqQAhg0BKgCQBDgNBKgYQBCghgJg1QAKguAogYIAFgCQB6gbBABBQBABDggB4QgfB5h/BzQgwAihLARQg+ATg9AAIgigCg");
	this.shape_358.setTransform(1044.2273,359.0742);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#794F3E").s().p("AiNEHQh9gMgnhUQgohTBGhoQAjgzBJgBQBEgKBKgXQBDgfgEg2QANguAqgWIAFgBQB8gXA8BFQA+BFgmB3QgkB3iDBtQgyAghJAQQg5APg4AAQgWAAgWgDg");
	this.shape_359.setTransform(1043.3695,358.4693);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#794F3E").s().p("AiXEBQh9gQgkhVQglhUBJhmQAkgyBKACQBEgJBLgUQBDgdABg3QARguArgTIAGgBQB8gQA5BHQA6BJgrB1QgrB1iHBlQgyAehJANQgzAMgxAAQgdAAgcgEg");
	this.shape_360.setTransform(1042.421,357.7378);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#794F3E").s().p("AikD4Qh7gVghhWQgihWBNhiQAngxBJAEQBEgGBMgQQBFgbAHg2QAVgtAtgRIAFgBQB9gIA1BLQA1BMgyBxQgyBziMBdQgzAchHAJQgrAIgqAAQgmAAgkgHg");
	this.shape_361.setTransform(1041.3183,356.7559);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#794F3E").s().p("AiyDuQh6gdgdhXQgdhXBShfQApgvBJAJQBFgCBMgNQBGgXANg2QAagrAvgOIAFAAQB9ABAvBOQAwBPg6BuQg7BviQBSQg1AYhGAGQggAEgfAAQgxAAgugKg");
	this.shape_362.setTransform(1040.0892,355.4492);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#794F3E").s().p("AjDDfQh4gkgXhZQgXhZBXhZQAsgsBIANQBFACBNgIQBHgTAUg0QAfgqAwgJIAFAAQB9AMApBRQAoBThDBoQhCBqiWBGQg3AVhEABIgjABQhBAAg6gRg");
	this.shape_363.setTransform(1038.8235,353.8882);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#794F3E").s().p("Ag7DlQhUAAhHgdQh1gtgQhbQgRhZBfhTQAwgpBGATQBFAIBNgCQBJgNAagyQAlgmAxgEIAGAAQB7AYAgBWQAhBWhOBhQhOBjiZA3QgvAMg0AAIgZgBg");
	this.shape_364.setTransform(1037.483,352.0081);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#794F3E").s().p("AhSDWQhTgIhFgjQhxg4gHhcQgIhbBmhJQAygkBFAZQBEAOBMAFQBLgGAiguQAqgiAyABIAFACQB4AlAWBYQAXBahYBYQhXBZieAmQgeAFgdAAQgfAAghgFg");
	this.shape_365.setTransform(1036.226,350.0218);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#794F3E").s().p("AhuC+QhRgShBgrQhphEADhbQADhcBtg9QA3geBBAhQBCAVBLAOQBKADArgpQAwgbAyAJIAEACQByA0AKBbQALBchjBLQhjBOigAPIgPAAQgzAAg3gOg");
	this.shape_366.setTransform(1035.1212,347.5397);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#794F3E").s().p("AgWDVQg7gHg6gXQhPgdg6gzQhfhRAPhbQAPhaB1guQA6gXA8AqQA+AdBJAZQBJAMAyghQA1gTAxARIAEADQBpBGgEBaQgEBchtA8QhhA2iGAAIglgBg");
	this.shape_367.setTransform(1034.4551,342.1565);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#794F3E").s().p("Ag4DYQg6gPg0gfQhKgngzg7QhThdAchYQAchXB6geQA8gOA2AxQA6AnBEAiQBHAWA4gXQA5gJAuAYIAEAEQBbBVgSBZQgSBbh2ApQhCAYhOAAQg9AAhCgOg");
	this.shape_368.setTransform(1034.4292,336.5546);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#794F3E").s().p("AhbDQQg2gYgvgkQhDgzgphBQhEhoAohTQAphTB9gLQA+gFAuA5QAzAvA/AsQBDAhA8gMQA7ABAqAhIADAEQBMBjghBVQgiBWh7AVQgiAGgjAAQheAAhpgqg");
	this.shape_369.setTransform(1035.1687,331.1823);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#794F3E").s().p("Ah4DBQgygggogqQg8g7gghFQg0hyA0hNQAzhLB9AGQA/AEAlA/QArA1A5A0QA+AqA/AAQA7AMAkAnIADAEQA6BuguBPQguBQh9ABIgFAAQh7AAiChNg");
	this.shape_370.setTransform(1036.5437,326.6543);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#794F3E").s().p("ABhEgQh8gRh3hiQgsgngigtQgzhCgXhJQgkh4A9hFQA9hFB7AYQA9AMAdBDQAkA7AxA7QA4AyBAALQA5AWAeAsIACAFQApB2g5BHQgvA5hYAAQgWAAgZgDg");
	this.shape_371.setTransform(1038.4616,322.6815);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#794F3E").s().p("AA8EqQh4gihohwQgogrgcgwQgrhHgOhMQgWh7BEg9QBFg+B4AmQA6ATAWBGQAdA+AqBBQAyA4A+AWQA3AeAXAwIACAFQAZB7hDA/QgsAphCAAQgjAAgqgMg");
	this.shape_372.setTransform(1040.5884,319.4856);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#794F3E").s().p("AAcEuQhzgvhbh6QgjgwgXgvQgkhLgHhNQgLh9BKg3QBKg2B0AwQA5AYAOBIQAYBBAkBFQAsA8A8AeQA0AmASAzIAAAGQAMB8hKA3QgnAeg0AAQgtAAg1gWg");
	this.shape_373.setTransform(1042.6566,317.0837);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#794F3E").s().p("AAAEuQhug6hNiBQgfgygTgwQgehOgBhNQgBh+BOgwQBOgwBwA5QA2AdAJBJQATBCAeBHQAnBAA6AlQAwAtANA2IAAAFQgBB9hPAvQgjAWgqAAQg0AAg8ghg");
	this.shape_374.setTransform(1044.6736,315.1545);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#794F3E").s().p("AgVEtQhqhDhCiFQgbg1gQgvQgahPAFhNQAGh+BRgsQBRgrBrBAQA2AgAEBJQAOBEAaBJQAkBAA2AuQAtAxAIA4IAAAFQgMB9hRApQggAPgiAAQg5AAhAgqg");
	this.shape_375.setTransform(1046.3912,313.7078);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#794F3E").s().p("AgoEqQhlhKg4iIQgXg2gOguQgVhRAIhNQANh9BTgnQBTgoBoBGQAzAjABBJQALBEAWBKQAgBDAzAzQAqA3AEA4IgBAFQgUB7hVAjQgbAMgdAAQg9AAhDg0g");
	this.shape_376.setTransform(1047.9147,312.577);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#794F3E").s().p("Ag3EnQhghQgviKQgVg3gMgtQgShSAMhMQARh9BVgkQBVgkBlBKQAyAlgDBJQAIBFAUBLQAdBDAwA5QAnA6ABA6IgBAFQgcB6hXAdQgXAIgZAAQhBAAhFg7g");
	this.shape_377.setTransform(1049.1758,311.6663);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#794F3E").s().p("AhCEkQhchVgniKQgTg4gLgsQgQhTAOhLQAWh8BVgiQBWghBiBNQAxAmgEBJQAGBFARBLQAbBFAuA9QAkA+gDA6IgBAFQghB5hZAYQgUAGgVAAQhEAAhGhCg");
	this.shape_378.setTransform(1050.1689,310.9851);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#794F3E").s().p("AhLEhQhYhZgiiLQgQg4gLgrQgNhTAPhLQAYh8BXgfQBXgfBgBPQAwAngGBJQAEBFAPBMQAaBFArBCQAiBBgGA6IgBAFQgnB2hZAWQgSAEgRAAQhHAAhGhIg");
	this.shape_379.setTransform(1051.0746,310.4394);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#794F3E").s().p("AhTEeQhUhdgciKIgahiQgMhTARhMQAbh7BYgdQBWgeBgBRQAvAogIBJQADBFAOBMQAYBGApBFQAfBEgHA6IgCAFQgsB1haASQgPADgOAAQhKAAhGhNg");
	this.shape_380.setTransform(1051.8488,309.9662);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#794F3E").s().p("AhaEbQhRhggXiJIgYhhQgLhUARhKQAdh6BXgdQBYgdBeBSQAvApgJBJQACBFANBMQAXBGAnBJQAdBGgJA7IgCAFQgvBzhbAPQgMACgMAAQhNAAhGhSg");
	this.shape_381.setTransform(1052.5034,309.5984);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#794F3E").s().p("AhfEYQhPhigSiJQgNg4gLgnQgJhTAShMQAdh5BYgdQBYgbBdBSQAvAqgKBJQACBFAMBMQAWBGAlBMQAbBJgLA7IgCAFQgyBzhcAMIgUABQhPAAhFhXg");
	this.shape_382.setTransform(1053.0805,309.297);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#794F3E").s().p("AhkEWQhMhkgPiIQgMg5gLglQgJhUAShLQAeh6BZgbQBXgbBdBTQAuApgJBJQABBFAMBNQAWBGAjBPQAaBLgOA7IgCAFQg2BxhaAKIgRABQhRAAhFhag");
	this.shape_383.setTransform(1053.5695,309.0393);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#794F3E").s().p("AhoETQhKhlgLiHQgLg4gMglQgJhUAThKQAfh6BYgbQBXgbBdBTQAuAqgKBJQABBFAMBMQAWBHAgBRQAZBNgPA8IgCAFQg4BwhcAIIgMAAQhUAAhEheg");
	this.shape_384.setTransform(1054.0015,308.7961);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#794F3E").s().p("AhrERQhIhngJiGQgKg5gMgjQgJhTAThLQAeh5BYgcQBXgbBeBUQAuAqgKBJQABBFALBMQAWBHAfBUQAXBPgQA8IgCAFQg7BvhbAGIgJAAQhWAAhDhhg");
	this.shape_385.setTransform(1054.4086,308.6091);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#794F3E").s().p("AhqEPQhFhogHiEQgJg6gNghQgKhTAThLQAfh6BXgbQBXgbBeBTQAuAqgKBJQABBFAMBMQAsCOAMCdIgCAFQg9BthbAFIgIAAQhWAAhDhkg");
	this.shape_386.setTransform(1054.3388,308.4295);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#794F3E").s().p("AhsENQhEhpgDiDQgKg5gOggQgJhUAShKQAeh6BYgcQBXgbBeBTQAuApgJBJQABBFAMBNQAsCNAICjIgCAEQg+BthcADIgFAAQhYAAhChng");
	this.shape_387.setTransform(1054.5888,308.2857);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#794F3E").s().p("AhtELQhDhqgBiCQgJg5gPgeQgKhTAShLQAeh6BYgdQBXgbBeBSQAuAqgJBJQACBFAMBMQAtCNAECoIgDAEQg/BshcABIgCAAQhaAAhBhpg");
	this.shape_388.setTransform(1054.7849,308.1567);
	this.shape_388._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_321}]}).to({state:[{t:this.shape_322}]},1).to({state:[{t:this.shape_323}]},1).to({state:[{t:this.shape_324}]},1).to({state:[{t:this.shape_325}]},1).to({state:[{t:this.shape_326}]},1).to({state:[{t:this.shape_327}]},1).to({state:[{t:this.shape_328}]},1).to({state:[{t:this.shape_329}]},1).to({state:[{t:this.shape_330}]},1).to({state:[{t:this.shape_331}]},1).to({state:[{t:this.shape_332}]},1).to({state:[{t:this.shape_333}]},1).to({state:[{t:this.shape_334}]},1).to({state:[{t:this.shape_335}]},1).to({state:[{t:this.shape_336}]},1).to({state:[{t:this.shape_337}]},1).to({state:[{t:this.shape_338}]},1).to({state:[{t:this.shape_339}]},1).to({state:[{t:this.shape_340}]},1).to({state:[{t:this.shape_341}]},1).to({state:[{t:this.shape_342}]},1).to({state:[{t:this.shape_343}]},1).to({state:[{t:this.shape_344}]},1).to({state:[{t:this.shape_345}]},1).to({state:[{t:this.shape_346}]},1).to({state:[{t:this.shape_347}]},1).to({state:[{t:this.shape_348}]},1).to({state:[{t:this.shape_349}]},1).to({state:[{t:this.shape_350}]},1).to({state:[{t:this.shape_351}]},1).to({state:[{t:this.shape_352}]},1).to({state:[{t:this.shape_353}]},1).to({state:[{t:this.shape_354}]},1).to({state:[{t:this.shape_355}]},1).to({state:[{t:this.shape_356}]},1).to({state:[{t:this.shape_357}]},1).to({state:[{t:this.shape_358}]},1).to({state:[{t:this.shape_359}]},1).to({state:[{t:this.shape_360}]},1).to({state:[{t:this.shape_361}]},1).to({state:[{t:this.shape_362}]},1).to({state:[{t:this.shape_363}]},1).to({state:[{t:this.shape_364}]},1).to({state:[{t:this.shape_365}]},1).to({state:[{t:this.shape_366}]},1).to({state:[{t:this.shape_367}]},1).to({state:[{t:this.shape_368}]},1).to({state:[{t:this.shape_369}]},1).to({state:[{t:this.shape_370}]},1).to({state:[{t:this.shape_371}]},1).to({state:[{t:this.shape_372}]},1).to({state:[{t:this.shape_373}]},1).to({state:[{t:this.shape_374}]},1).to({state:[{t:this.shape_375}]},1).to({state:[{t:this.shape_376}]},1).to({state:[{t:this.shape_377}]},1).to({state:[{t:this.shape_378}]},1).to({state:[{t:this.shape_379}]},1).to({state:[{t:this.shape_380}]},1).to({state:[{t:this.shape_381}]},1).to({state:[{t:this.shape_382}]},1).to({state:[{t:this.shape_383}]},1).to({state:[{t:this.shape_384}]},1).to({state:[{t:this.shape_385}]},1).to({state:[{t:this.shape_386}]},1).to({state:[{t:this.shape_387}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).to({state:[{t:this.shape_388}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_388).wait(67).to({_off:false},0).wait(23));

	// хвост
	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#946652").s().p("AiJOmQhogRgckeQgaj6AwlJIAOhcQAhjBBYi6QBNi1BFiIQA8iDANgkQAYgqApAPQA0AIADAlQALAuAGCEQAZD/AKGfIgLBQQhAGDh3EFQhtD0hkAAIgNgBg");
	this.shape_389.setTransform(948.5046,552.5094);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#946652").s().p("AiqOfQhngVgOkfQgOj7A/lHIAShYQAni/Bci4QBSixBIiHQA/iAAOgkQAZgqApAQQA0AKACAlQAKAuACCFQASEAgBGeIgOBSQhOGAiIEBQh2DqhiAAQgIAAgJgCg");
	this.shape_390.setTransform(945.2285,551.8686);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#946652").s().p("AjMOXQhmgbgBkeQgBj8BOlDIAWhVQAui+BgizQBVivBMiEQBCh/AQgjQAagpAoARQA0AMABAkQAIAvgBCEQALEAgNGfQgGAogKAsQhcF9iZD7Qh+DghhAAQgLAAgKgDg");
	this.shape_391.setTransform(942.0832,551.1357);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#946652").s().p("AjwOOQhkggAMkfQALj7Bdk/IAZhRQA1i8BkiwQBYirBQiCQBGh9AQgjQAbgoAoASQA0ANAAAkQAGAvgECFQAEEAgZGeQgHAogMAuQhqF5ipD1QiGDWhfAAQgNAAgMgEg");
	this.shape_392.setTransform(939.2479,550.2722);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#946652").s().p("AkVODQhkglAbkdQAWj7Bsk6IAchNQA9i6BmisQBdioBSh/QBJh8ASgiQAcgoAoAUQAzAOgBAkQAFAvgICFQgDEAgkGcQgJApgNAwQh5F0i3DuQiODLheAAQgPAAgNgFg");
	this.shape_393.setTransform(936.6294,549.2858);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#946652").s().p("Ak6N2QhhgpAokcQAij5B7k1QAQgpAOggQBEi3BqipQBgikBVh9QBNh5ASgiQAdgnAoAUQAyAQgCAkQAEAvgMCFQgJEAgwGbQgJAogQAyQiGFvjHDnQiUC/hdAAQgSAAgPgHg");
	this.shape_394.setTransform(933.9932,548.1866);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#946652").s().p("AleNoQhfgtA1kaQAuj4CKktIAhhGQCUlqDfkLQBQh3ATghQAegmAnAVQAyARgDAkQADAvgQCEIgTE3QgOCugqC1QgLAogSA0QiUFpjVDeQiaCzhcAAQgUAAgRgIg");
	this.shape_395.setTransform(931.3684,546.9631);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#946652").s().p("AmANZQhdgyBCkXQA5j1CYkmQAVgpAPgZQCilkDhkEQBTh1AUghQAfglAmAXQAyASgEAkQABAvgTCEIgbE2QgUCuguCzQgMAogVA1QihFjjkDVQidCnhcAAQgWAAgTgKg");
	this.shape_396.setTransform(928.7537,545.6353);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#946652").s().p("AmiNJQhag2BPkUQBFjyClkfQAXgoAPgWQCulcDkj/QBXhyAUggQAhglAlAYQAxAUgFAkQABAvgXCDIgkE1QgYCtg0CyQgMAngYA3QiuFejzDJQihCchbAAQgZAAgUgMg");
	this.shape_397.setTransform(926.2017,544.1949);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#946652").s().p("AnDM3QhXg7BckPQBQjvCzkXQAYgnAPgSQC7lWDnj4QBZhwAWggQAhgjAlAZQAxAVgGAkQgBAvgbCCIgsE0QgdCtg5CwQgNAngbA4Qi6FXkBC+QijCQhbAAQgcAAgWgOg");
	this.shape_398.setTransform(923.6751,542.6579);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#946652").s().p("AniMkQhVg/BpkLQBbjqDAkOQAbgmAOgPQDHlPDpjxQBchuAXgfQAigiAkAaQAwAWgHAkQgCAvgeCBIg1EzQghCsg+CuQgPAngdA5QjHFPkOCzQilCDhaAAQggAAgWgQg");
	this.shape_399.setTransform(921.1856,541.0367);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#946652").s().p("AoBMPQhRhCB1kGQBmjlDNkFQAcgkAOgNQDTlGDrjrQBfhrAXgfQAkghAjAaQAvAYgIAjQgDAwgiCAQgaB+gjCzQgmCrhCCtQgQAnghA6QjTFGkaCmQilB4haAAQgkAAgYgUg");
	this.shape_400.setTransform(918.7388,539.2842);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#946652").s().p("AofL5QhOhGCCj/QBwjhDZj7QAegjANgJQDgk9DrjmQBjhoAYgeQAkghAjAcQAuAZgIAjQgFAvglB/QgeB9goCzQgrCqhHCrQgRAlgjA8QjgE+kmCYQijBshaAAQgoAAgagXg");
	this.shape_401.setTransform(916.3629,537.4767);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#946652").s().p("Ao7LiQhLhKCOj5QB8jbDkjwQAfghAMgHQDrk1DtjfQBmhmAZgdQAlgfAhAcQAuAagKAjQgGAvgoB/IhOEtQgvCohMCqQgSAlgnA8QjqE1kyCKQijBghYAAQguAAgagag");
	this.shape_402.setTransform(914.0402,535.5628);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#946652").s().p("ApXLKQhHhNCZjyQCGjVDvjlQAhggALgEQD2krDvjaQBohjAZgdQAmgeAhAdQAuAcgLAjQgHAugsB+QglB7gxCwQg1CnhQCnQgSAlgrA8Qh7CWidBoQiTBpiHBBQifBUhXAAQg0AAgcgeg");
	this.shape_403.setTransform(911.8069,533.5558);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#946652").s().p("ApxKyQhDhRCkjrQCQjPD6jZQAigeAKgBQEAkhDxjVQBqhgAbgcQAmgdAhAeQAsAdgMAiQgJAvgvB8QgnB6g3CuQg5CmhUClQgUAkguA9QiACRiiBgQiaBiiLA7QibBIhXAAQg6AAgcggg");
	this.shape_404.setTransform(909.6455,531.4899);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#946652").s().p("ApKLWQhJhMCUj1QCAjYDrjrQAgghAMgEQDwkwDvjcQBnhkAZgdQAmgfAhAdQAuAbgLAjQgHAugqB+QgjB8gvCwQgzCohOCoQgSAlgpA8QjwEwk4CDQihBZhYAAQgxAAgagbg");
	this.shape_405.setTransform(912.829,534.4966);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#946652").s().p("AohL4QhOhHCCj/QByjgDZj7QAegiANgKQDgk9DtjkQBjhoAYgeQAlggAiAbQAvAZgJAkQgFAvgmB/QgeB9gpCyQgrCqhICrQgRAlgkA7QjfE+knCXQikBshZAAQgpAAgZgXg");
	this.shape_406.setTransform(916.1855,537.3464);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#946652").s().p("An1MYQhThBBwkIQBhjoDHkJQAbglAPgOQDOlJDsjtQBfhsAXgfQAjghAkAaQAvAXgIAkQgDAvggCBQgZB9giC0QglCrhBCuQgPAngfA5QjPFKkUCrQilB9haAAQgiAAgXgSg");
	this.shape_407.setTransform(919.6662,539.9832);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#946652").s().p("AnHM0QhYg7BekPQBRjtCzkXQAZgmAPgTQC9lVDqj2QBahwAWgfQAigjAkAZQAwAVgGAkQgBAvgcCCQgUB/gaC1QgfCsg6CwQgOAngaA4Qi9FUkAC+QikCPhaAAQgdAAgVgPg");
	this.shape_408.setTransform(923.2734,542.4407);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#946652").s().p("AmXNOQhcg1BLkUQBAj0CgkiQAWgoAPgYQCqlfDnj/QBWhzAUggQAhglAlAYQAxATgEAkQAAAwgWCDQgPB/gUC2QgXCtgzCyQgNAogXA1QipFfjsDOQigCghcAAQgXAAgTgLg");
	this.shape_409.setTransform(926.9972,544.6645);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#946652").s().p("AllNlQhfguA3kZQAvj3CLktQATgpAPgdQBMi1BuijQBnigBah6QBRh2AUghQAfglAmAWQAyARgEAkQADAvgRCEIgXE2QgRCvgsC0QgLAogSAyQiYFpjVDcQiaCxhcAAQgUAAgRgIg");
	this.shape_410.setTransform(930.7476,546.6801);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#946652").s().p("AkxN5QhignAjkcQAej6B1k3IAfhLQBBi4BriqQBhilBWh9QBNh5ASgiQAdgmAoAUQAyAQgCAkQAEAvgMCEQgJEAgwGbQgJApgQAwQiCFwi/DpQiSDCheAAQgQAAgPgGg");
	this.shape_411.setTransform(934.5895,548.4374);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#946652").s().p("Aj6OKQhlggAPkeQAMj7Bgk/IAahRQA4i8BmivQBciqBRiAQBIh8ARgjQAcgnAoASQAzAOgBAlQAGAugGCFQgBEAgeGeQgIAngNAuQhvF3ioDzQiHDThfAAQgNAAgMgEg");
	this.shape_412.setTransform(938.3966,549.9544);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#946652").s().p("AjDOZQhngagFkeQgFj7BJlFIAUhXQAui+Bii1QBWiuBNiEQBDh/APgjQAbgpAoARQA0AMABAkQAIAvgCCFQAKEAgPGeQgGAogKAqQhaF9iQD8Qh8DjhhAAQgKAAgJgCg");
	this.shape_413.setTransform(942.309,551.2415);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#946652").s().p("AiQOjQhngSgakdQgXj7AzlIIAPhdQAjjABci6QBSizBIiIQA+iBAOgkQAYgpApAPQA0AKADAkQAJAuAECFQAUD/ABGfIgLBPQhGGBh3EDQhvDzhkAAIgOgCg");
	this.shape_414.setTransform(946.7401,552.2508);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#946652").s().p("AhbOrQhpgKgtkbQgpj5AclLQADguAGgzQAYjCBXi/QBLi5BEiKQA4iEANgkQAXgrAqAOQA0AIAEAkQALAuAJCFQAeD+ASGeIgIBMQgxGFheEHQhiEBhlAAIgIgBg");
	this.shape_415.setTransform(951.1939,553.0002);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#946652").s().p("AggOwQhqgDhBkXQg5j1AElNQAAgtACg4QAOjEBRjEQBFi8BAiOQAyiFALglQAWgsAqANQA1AFAFAkQANAuAOCEQAnD9AjGdIgFBIQgbGGhGELQhSEOhoAAIgCAAg");
	this.shape_416.setTransform(955.087,553.4877);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#946652").s().p("AicKjQhKjwgUlMQgDgtgBg9QADjDBLjJQA+jBA7iQQAuiIAJglQATgsArAKQA1AEAGAjQAPAtAUCEQAxD7AyGcQAAApgCAbQgFGHgtELQhAEXhqAEIgDABQhnAAhTkPg");
	this.shape_417.setTransform(958.275,553.7017);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#946652").s().p("AhuKwQhcjqgqlKQgGgtgGhCQgHjCBEjOQA3jEA2iUQApiJAIglQASguAqAJQA1ACAIAjQARAtAYCCQA8D5BCGaQABApgBAZQAPGFgUEKQgrEbhqALIgJAAQhjAAhjkAg");
	this.shape_418.setTransform(961.6638,553.6244);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#946652").s().p("AhOK6QhrjjhClGQgJgtgKhFQgSjBA9jTQAwjIAxiWQAjiLAHgmQAQguAsAIQA0gBAJAkQASArAeCBQBFD3BSGXQAEApgCAVQAlGDAFEHQgYEdhpATIgPABQhiAAhwjyg");
	this.shape_419.setTransform(966.4449,553.3121);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#946652").s().p("AgxLCQh7jbhYlAQgMgsgQhJQgci/A1jYQApjLAriZQAfiMAFgmQAOguAsAFQA1gCAKAiQAUArAiCAQBPD1BhGSQAGAqgCARQA6GAAdECQgEEehnAaQgKACgKAAQhgAAh9jjg");
	this.shape_420.setTransform(971.6297,552.7139);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#946652").s().p("AgULJQiKjShuk6QgQgrgUhLQgni+AujcQAgjOAnibQAYiNAEgmQANgvAsAEQA0gFAMAiQAWAqAnB/QBYDwBxGPQAGAqgBANICDJ3QAQEehlAhQgNAEgMAAQhfAAiIjTg");
	this.shape_421.setTransform(976.7892,551.8678);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#946652").s().p("AAHLNQiXjIiEkxQgTgqgahNQgxi7AmjgQAZjSAgicQATiOADgnQAKgvAsACQA1gGANAhQAXApAtB9QBgDtCBGKQAJAqgDAKQBjF2BLDyQAkEchiAoQgPAGgQAAQhdAAiTjDg");
	this.shape_422.setTransform(982.0269,550.7201);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#946652").s().p("AAiLQQili9iZknQgVgpghhPQg7i4AejkQARjUAbieQANiPABgmQAJgwAsAAQA0gIAPAhQAYAoAyB7QBqDqCQGEQAKAogEAHQB3FwBhDnQA5EZhhAvQgRAIgTAAQhcAAibixg");
	this.shape_423.setTransform(987.2766,549.3006);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#946652").s().p("AA9LQQixixiukbQgYgngnhRQhFi0AVjnQAJjWAVihQAIiPgBgmQAHgxAsgBQA0gLAQAhQAaAnA2B5QB0DlCeF/QAMAogGAEQCLFoB3DaQBLEUhcA2QgTALgYAAQhbAAihigg");
	this.shape_424.setTransform(992.4641,547.6551);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#946652").s().p("ABYLOQi9ijjBkPQgbglgthTQhPivAMjqQAAjYAPiiQADiPgDgnQAFgwAsgDQA0gNARAgQAcAmA7B3QB8DgCtF4QAOAngIACQBPCvBVB7QBQCDA0B/QBfEOhZA7QgVAPgcAAQhaAAiliPg");
	this.shape_425.setTransform(997.5604,545.7661);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#946652").s().p("AB3LKQjJiWjTkAQgdgjg1hTQhXirADjtQgJjZAJikQgEiPgDgmQADgxAsgEQAygPATAfQAdAlBAB1ICjEJQBZCXBFCsQAOAmgJgBQBYCqBeByQBZB8A+B6QByEHhVBCQgXASgiAAQhZAAimh9g");
	this.shape_426.setTransform(1002.1781,543.6613);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#946652").s().p("ABWLOQi9ili+kRQgaglgthSQhOivANjqQAAjXAPiiQACiPgCgnQAFgwAsgDQAzgNARAgQAcAmA7B3QB9DgCtF4QANAogHACQCdFfCGDQQBdEPhZA7QgVAOgcAAQhbAAijiRg");
	this.shape_427.setTransform(997.2458,545.9894);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#946652").s().p("AA3LQQivi0iokfQgXgnglhQQhDi0AVjmQAIjVAVigQAJiPgBgnQAHgwAsgBQA0gLAPAhQAbAnA2B5QBzDkCeGAQAMAogFAFQCIFqBwDgQBGEVhdA0QgTAKgXAAQhaAAigikg");
	this.shape_428.setTransform(991.8148,548.0365);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#946652").s().p("AAZLOQigjBiRkrQgUgpgehNQg5i4AejiQARjTAbieQANiOABgnQAJgwAsABQA0gJAPAhQAZApAxB7QBpDpCQGFQAKAogDAKQByFyBXDuQAwEahhAsQgQAHgSAAQhcAAiYi4g");
	this.shape_429.setTransform(986.2635,549.7859);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#946652").s().p("AgFLKQiSjNh4k2QgRgqgXhKQgui8AmjeQAZjPAgicQATiOADgmQAKgwAsADQA1gHANAiQAXApAtB9QBgDtCAGKQAIApgBAOICZJzQAaEchkAlQgOAFgOAAQheAAiNjLg");
	this.shape_430.setTransform(980.7293,551.2617);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#946652").s().p("AgmLEQiBjYhfk+QgOgsgRhGQgii/AtjZQAhjMAmiZQAZiNADgmQANgvAsAEQA0gFAMAiQAWAqAnB/QBXDxBxGPQAGApAAATQBGF+AhEDQADEehmAcQgLADgLAAQhfAAiCjdg");
	this.shape_431.setTransform(975.2604,552.3961);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#946652").s().p("AhGK7QhwjhhGlFQgKgtgLhCQgXjAA0jUQAojIAriXQAfiMAFgnQAOguAsAGQA1gCALAiQATArAiCAQBOD0BhGTQAEAqAAAXQAwGDAFEJQgTEehpAUQgIABgIAAQhhAAhzjvg");
	this.shape_432.setTransform(969.8497,553.1961);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#946652").s().p("AhrKwQhdjqgtlJIgNhqQgLjCA7jPQAwjEAwiVQAkiKAHgmQAQguArAHQA0AAAJAjQATAsAdCBQBED3BRGXQAEApgBAcQAYGFgYEOQgpEbhqAMIgJAAQhkAAhkj/g");
	this.shape_433.setTransform(964.8382,553.6542);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#946652").s().p("AicKkQhKjxgTlLQgDgugCg4QAAjDBCjJQA2jBA1iRQAqiJAIgmQASgtAqAJQA1ACAIAjQAQAsAYCDQA7D6BBGZQABApgBAgQABGHg1EPQg/EXhrAEIgDAAQhmAAhTkOg");
	this.shape_434.setTransform(961.1125,553.7779);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#946652").s().p("AgoOxQhqgFg+kYQg3j1AHlMIAEhgQALjDBIjEQA9i9A5iOQAviIAJglQAUgsAqALQA1AEAHAjQAPAtASCDQAxD8AxGcQAAApgDAlQgWGGhSEPQhUEMhoAAIgDAAg");
	this.shape_435.setTransform(957.7996,553.5955);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#946652").s().p("AhpOrQhpgMgokcQgkj5AilLIALhaQAXjCBMi/QBDi3A/iMQAziGALgkQAWgsAqANQA1AFAFAkQANAuANCEQAnD9AgGeQgBApgFApQgtGEhwELQhlD9hkAAIgKgBg");
	this.shape_436.setTransform(953.6243,553.0682);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#946652").s().p("AijOjQhngVgRkeQgQj7A7lHIARhUQAijABSi6QBKizBBiJQA5iDANgkQAXgrAqAOQA0AIAEAkQALAuAICFQAeD+APGfIgKBWQhEGCiNEEQh0DshiAAQgJAAgIgBg");
	this.shape_437.setTransform(948.8138,552.2348);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#946652").s().p("AjVOWQhmgdAGkfQAEj8BVlAIAWhNQAui+BWi0QBOivBHiFQA+iBAPgkQAYgpAqAPQA0AKACAlQAJAuADCEQASEAAAGfQgFAngKAzQhaF9iqD7QiCDbhfAAQgMAAgLgDg");
	this.shape_438.setTransform(943.4583,551.0776);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#946652").s().p("AkIOFQhjglAckdQAYj7Buk5QAPgqAMgcQBxl1DAkgQBEh+APgjQAbgpApARQAzAMABAlQAHAugCCFQAJEAgRGeQgHAogNA3QhxF1jFDxQiODJheAAQgPAAgOgGg");
	this.shape_439.setTransform(938.358,549.6042);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#946652").s().p("AlANxQhfgtAykaQArj3CHkwQASgpANgWQCHltDCkWQBJh8ARgiQAcgoAnATQAzAOAAAkQAFAvgHCFQgCEAghGcQgIApgSA6QiGFujfDjQiZC1hcAAQgTAAgRgIg");
	this.shape_440.setTransform(933.9589,547.8328);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#946652").s().p("Al3NZQhbg0BIkVQA/j0CekjQAWgoAMgQQCblkDFkNQBOh5ASgiQAdgmAnAVQAzAQgCAkQADAvgMCEQgMEAgxGbQgKAogWA+QicFkj5DSQigCihbAAQgYAAgTgLg");
	this.shape_441.setTransform(929.7608,545.7509);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#946652").s().p("AmrM+QhXg7BekOQBSjuC1kWQAZgmALgKQCwlZDGkGQBSh1ATghQAgglAmAWQAxASgDAkQACAvgSCEQgLB/gOC3QgRCugtCzQgMAogbBBQiwFakSC/QikCOhaAAQgdAAgWgPg");
	this.shape_442.setTransform(925.6457,543.3936);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#946652").s().p("AndMgQhShCBzkHQBljmDKkHQAcgkAKgEQDDlNDHj+QBWhyAVggQAhgkAlAXQAxAUgFAkQAAAvgXCDQgQB/gVC2QgZCtg0CyQgMAnghBDQhiCniMB/QiDB+h8BVQilB5haAAQgjAAgYgSg");
	this.shape_443.setTransform(921.6794,540.7978);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#946652").s().p("AoML+QhNhJCIj8QB2jeDfj2QAegiAIACQDXlADGj3QBbhvAXgfQAigjAkAZQAwAWgHAkQgBAvgcCCQgVB+gcC1QggCsg7CvQgOAngnBGQhrCgiZB0QiOB1iDBLQikBlhZAAQgrAAgZgXg");
	this.shape_444.setTransform(917.8937,537.9393);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#946652").s().p("Ao4LYQhHhOCbjxQCHjUDxjjQAhggAGAHQDokyDHjwQBghrAXgfQAjghAjAaQAwAYgIAjQgEAwghCAQgaB+gjCzQgmCrhCCtQgRAmgsBHQh0CZikBpQiZBriKBAQieBShYAAQg1AAgageg");
	this.shape_445.setTransform(914.2924,534.8589);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#946652").s().p("AoML9QhNhICHj8QB3jeDej2QAegiAJACQDWlADHj3QBbhvAXgfQAigjAkAZQAwAWgHAkQgBAvgdCCQgVB+gcC1QgfCsg8CvQgOAngnBFQhrChiYB0QiOB1iEBLQijBlhZAAQgrAAgZgYg");
	this.shape_446.setTransform(917.8687,537.928);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#946652").s().p("AneMfQhRhCBykGQBljmDKkHQAcglAKgEQDElNDHj9QBWhyAVggQAhgkAlAXQAxAUgFAkQAAAvgXCDQgQB/gVC2QgZCtg1CxQgMAoghBDQhiCniMB+QiDB+h8BVQilB6haAAQgjAAgYgTg");
	this.shape_447.setTransform(921.6583,540.7728);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#946652").s().p("AmsM+QhXg7BekPQBSjuC1kWQAZgmALgKQCxlZDGkFQBSh1AUghQAfglAmAWQAyASgEAkQACAvgSCEIgZE2QgSCugtCzQgMAogbBAQiwFakSC/QikCOhaAAQgdAAgWgOg");
	this.shape_448.setTransform(925.5739,543.3671);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#946652").s().p("Al4NZQhbg0BIkVQA/j0CekjQAWgpAMgPQCclkDGkNQBOh4ASgiQAegnAnAVQAyAQgCAlQAEAvgNCEQgHCAgHC2QgLCvgmC1QgKAogWA+QidFkj4DSQigCihbAAQgYAAgTgLg");
	this.shape_449.setTransform(929.6695,545.702);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#946652").s().p("AlBNxQhfgtAykaQArj4CHkvQASgpANgWQCIltDEkWQBJh8AQgiQAdgoAnAUQAzAOgBAkQAGAvgICFQgCEAgjGcQgIAogSA6QiHFujeDiQiZC2hcAAQgUAAgQgIg");
	this.shape_450.setTransform(933.8293,547.7691);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#946652").s().p("AkKOFQhiglAckdQAYj6Buk6QAPgqAMgcQBzl2DBkeQBEh/AQgjQAagoApARQA0ANAAAkQAHAvgCCEQAHEAgSGeQgHApgOA1QhxF2jEDwQiODIhfAAQgPAAgOgFg");
	this.shape_451.setTransform(938.1569,549.5464);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#946652").s().p("AjWOVQhlgdAGkeQAEj7BVlCIAWhNQAui+BYi0QBPiuBHiFQA/iBAOgkQAZgpAqAQQA0AKACAkQAJAuACCFQASEAgDGeQgEApgLAxQhcF9ioD7QiCDbhgAAQgMAAgLgEg");
	this.shape_452.setTransform(943.1264,551.0157);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#946652").s().p("AijOiQhngVgRkeQgQj7A8lHIAQhUQAjjABTi5QBLizBCiJQA6iDANgkQAYgqApAOQA0AIAEAkQALAuAHCFQAcD+AOGfIgLBWQhFGBiMEEQh0DshiAAQgJAAgIgCg");
	this.shape_453.setTransform(948.3971,552.1884);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#946652").s().p("AhqOrQhpgMgnkcQgkj5AilLIALhbQAXjCBOi+QBFi4A/iLQA0iFALglQAWgrAqAMQA1AGAFAkQAMAuANCEQAlD9AeGeQgBApgFAoQgvGFhuEKQhmD9hjAAIgLgBg");
	this.shape_454.setTransform(953.1743,553.0419);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#946652").s().p("AgpOwQhqgEg9kYQg3j1AIlNIADhgQAMjEBJjDQA+i9A7iOQAuiHALglQAUgsAqALQA1AEAGAkQAPAsASCEQAvD8AuGcQAAApgDAkQgXGGhREOQhVEMhnAAIgEAAg");
	this.shape_455.setTransform(957.2996,553.5695);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#946652").s().p("AidKkQhKjxgSlLQgDgugCg5QABjDBDjJQA4jAA2iSQAriJAIglQATgtAqAJQA0ADAIAjQAQAsAXCDQA5D6A+GZQABAqgBAfQAAGHg0EOQhAEXhqAEIgDAAQhnAAhTkOg");
	this.shape_456.setTransform(960.5625,553.7451);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#946652").s().p("AhsKxQhdjqgslJIgNhsQgLjCA+jPQAxjEAxiUQAliLAHglQARguArAIQA0AAAJAjQASAsAcCBQBDD4BNGXQADApAAAbQAWGFgWENQgqEbhqAMIgJABQhjAAhlj/g");
	this.shape_457.setTransform(964.2104,553.6416);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#946652").s().p("AhHK7QhvjhhGlFQgLgtgLhDQgWjBA2jTQAqjJAtiWQAgiMAFgmQAPguAsAGQA1gCAJAjQATAqAiCBQBMD0BdGUQAFAqgBAWQAuGDAGEIQgSEehqAUQgHABgIAAQhhAAh0jvg");
	this.shape_458.setTransform(969.1713,553.1908);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#946652").s().p("AgmLEQiAjYhhk/QgNgrgRhIQgii+AwjZQAijMAoiaQAaiMAEgmQANgvAsAEQA1gEALAiQAVArAmB/QBVDxBtGQQAGApAAARQBDF/AkECQADEehnAcQgKADgLAAQhgAAiBjdg");
	this.shape_459.setTransform(974.5615,552.4264);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#946652").s().p("AgGLLQiRjOh5k1QgQgrgYhLQgti8AojeQAbjPAjicQAUiNADgnQALgvAsADQA1gHANAiQAWAqArB9QBfDuB8GLQAIApgCANQBbF5A9D4QAbEdhlAlQgNAFgPAAQheAAiNjLg");
	this.shape_460.setTransform(979.9853,551.2995);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#946652").s().p("AAYLOQigjBiRkrQgUgpgehPQg4i4AgjiQAUjTAcieQAPiOABgnQAKgvAsABQA0gIAOAhQAZAoAwB8QBmDqCNGGQAJAogDAJQBwFzBYDsQAwEahhAsQgQAIgSAAQhcAAiYi5g");
	this.shape_461.setTransform(985.5093,549.8692);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#946652").s().p("AA2LQQiui0iokfQgXgngmhRQhDi1AYjmQALjWAXigQAKiPgBgmQAIgwAsAAQA0gLAPAhQAaAoA1B5QBxDmCaGAQALAogFAFQCFFqByDeQBGEWhdAzQgTALgXAAQhaAAigilg");
	this.shape_462.setTransform(991.0221,548.1223);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#946652").s().p("ABULPQi8ili+kRQgbglgshTQhNiwAPjrQACjYARihQAEiPgBgnQAFgwAsgDQA0gMARAgQAbAnA5B3QB7DhCoF7QAMAngHABQBNCwBUB7QBPCEAzB/QBcEPhZA7QgVAOgcAAQhaAAikiRg");
	this.shape_463.setTransform(996.4458,546.0763);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#946652").s().p("ABHLQQi3isizkYQgagngphRQhIiyATjpQAGjWATihQAHiPgBgnQAGgwAsgCQA0gLAQAgQAbAnA3B5QB2DjCjF8QAMAogGADQCRFkB9DXQBTEShcA4QgUAMgZAAQhaAAiiiag");
	this.shape_464.setTransform(994.0917,547.043);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#946652").s().p("AA5LQQiwizipkeQgXgngnhRQhDi0AWjnQAJjVAWigQAJiPgBgmQAIgwAsgBQA0gLAPAhQAbAnA1B5QByDmCdF/QAMAogGAEQCIFqBzDdQBHEWhdA0QgTAKgXAAQhaAAigijg");
	this.shape_465.setTransform(991.6976,547.9489);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#946652").s().p("AArLPQipi5ifkkQgWgpgjhPQg+i2AZjkQANjUAYifQALiPAAgnQAIgvAsgBQA0gJAPAgQAaAoA0B6QBuDnCXGCQAKAogDAHQB+FtBnDlQA9EYhfAwQgRAKgVAAQhbAAiditg");
	this.shape_466.setTransform(989.3139,548.8016);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#946652").s().p("AAdLOQiii/iUkqQgUgpgghNQg6i4AdjjQAQjSAbieQANiPABgmQAJgwAsAAQA0gJAPAhQAZAoAxB7QBrDpCQGEQAKAogDAKQB1FwBbDsQA0EahhAtQgRAIgTAAQhcAAiZi2g");
	this.shape_467.setTransform(986.899,549.5628);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#946652").s().p("AAPLNQibjFiJkvQgTgpgchNQg1i5AgjhQAUjRAcidQAQiOABgnQAKgvAsABQA0gIAOAhQAYAoAwB8QBmDqCLGHQAJAogBAMQBqF0BPDyQApEbhiAqQgPAGgRAAQhcAAiWi+g");
	this.shape_468.setTransform(984.4898,550.2945);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#946652").s().p("AABLLQiUjLh+kzQgSgrgYhKQgxi7AkjeQAXjQAficQARiOACgnQALgvAsACQA0gIAOAiQAXApAuB8QBjDtCEGIQAJAogBAOQBhF3BCD4QAfEdhkAmQgOAFgPAAQheAAiQjHg");
	this.shape_469.setTransform(982.0666,550.9428);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#946652").s().p("AgNLIQiNjQhyk4QgRgqgVhJQgri8AmjcQAajPAhibQAUiNADgnQALgvAsACQA0gGANAiQAXApAsB9QBfDtB+GLQAIApgBAQQBYF6A1D9QAUEdhlAjQgNAEgNAAQheAAiLjQg");
	this.shape_470.setTransform(979.6879,551.5357);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f("#946652").s().p("AgcLFQiFjVhnk8QgOgsgThGQgni+AqjZQAdjNAjiaQAWiOADgmQAMgvAsADQA1gFAMAiQAXApApB+QBbDwB4GMQAIAogBATQBOF9AoEBQAKEehnAfQgLADgMAAQhfAAiFjYg");
	this.shape_471.setTransform(977.318,552.0614);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#946652").s().p("AgrLCQh+jahblAQgNgsgQhEQghi/AsjXQAgjLAliZQAZiNAEgnQAMgvAsAEQA1gEAMAiQAVAqAnB+QBYDxByGOQAHApAAAVQBDF/AbEFQgBEehnAbQgKADgKAAQhgAAh/jgg");
	this.shape_472.setTransform(975.001,552.506);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#946652").s().p("Ag6K+Qh2jfhPlCQgLgtgOhCQgcjAAvjVQAjjJAniYQAbiNAEgmQAOgvAsAFQA0gEAMAjQAVAqAkB/QBUDyBsGQQAGApAAAXQA6GBANEJQgLEehpAXQgJACgIAAQhhAAh4jog");
	this.shape_473.setTransform(972.6871,552.9255);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#946652").s().p("AhJK5QhujihDlFQgKgtgLhAQgXjBAyjSQAmjIApiXQAdiMAFgmQAOgvAsAGQA1gDALAiQATArAkCAQBQDzBlGSQAFApABAZQAvGDgBEMQgVEdhpATIgPACQhiAAhxjxg");
	this.shape_474.setTransform(970.3362,553.2143);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#946652").s().p("AhaK0Qhljmg4lHQgIgtgIg+QgSjBA0jQQApjGAriWQAfiMAGgmQAPguAsAGQAzgCALAiQATArAiCBQBMD0BfGUQAEAoABAdQAlGDgOEPQggEchqAQIgMABQhjAAhqj5g");
	this.shape_475.setTransform(968.1724,553.4615);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#946652").s().p("AhuKvQhcjqgslJQgGgtgGg7QgNjCA3jOQAsjEAtiVQAhiLAHgmQAPguAsAHQAzgCAKAjQATArAfCBQBJD2BYGVIAEBHQAbGFgcEQQgqEchqALIgJABQhkAAhkkAg");
	this.shape_476.setTransform(966.2875,553.6585);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#946652").s().p("AiDKqQhUjtgglLIgIhlQgIjDA5jLQAvjDAviTQAjiLAHgmQARgtArAHQA0gBAJAkQATArAdCBQBED3BSGWIADBLQARGFgqESQg1EYhrAIIgGAAQhkAAhckGg");
	this.shape_477.setTransform(964.6088,553.7413);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#946652").s().p("AibKkQhLjwgTlMQgDgtgCg2QgDjCA8jKQAxjAAxiTQAmiKAHglQARguArAIQA0ABAJAjQASArAbCCQBAD5BMGXIACBMQAHGHg5ERQg/EXhrAEIgDAAQhmAAhUkNg");
	this.shape_478.setTransform(963.1561,553.7931);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_389}]}).to({state:[{t:this.shape_390}]},1).to({state:[{t:this.shape_391}]},1).to({state:[{t:this.shape_392}]},1).to({state:[{t:this.shape_393}]},1).to({state:[{t:this.shape_394}]},1).to({state:[{t:this.shape_395}]},1).to({state:[{t:this.shape_396}]},1).to({state:[{t:this.shape_397}]},1).to({state:[{t:this.shape_398}]},1).to({state:[{t:this.shape_399}]},1).to({state:[{t:this.shape_400}]},1).to({state:[{t:this.shape_401}]},1).to({state:[{t:this.shape_402}]},1).to({state:[{t:this.shape_403}]},1).to({state:[{t:this.shape_404}]},1).to({state:[{t:this.shape_405}]},1).to({state:[{t:this.shape_406}]},1).to({state:[{t:this.shape_407}]},1).to({state:[{t:this.shape_408}]},1).to({state:[{t:this.shape_409}]},1).to({state:[{t:this.shape_410}]},1).to({state:[{t:this.shape_411}]},1).to({state:[{t:this.shape_412}]},1).to({state:[{t:this.shape_413}]},1).to({state:[{t:this.shape_414}]},1).to({state:[{t:this.shape_415}]},1).to({state:[{t:this.shape_416}]},1).to({state:[{t:this.shape_417}]},1).to({state:[{t:this.shape_418}]},1).to({state:[{t:this.shape_419}]},1).to({state:[{t:this.shape_420}]},1).to({state:[{t:this.shape_421}]},1).to({state:[{t:this.shape_422}]},1).to({state:[{t:this.shape_423}]},1).to({state:[{t:this.shape_424}]},1).to({state:[{t:this.shape_425}]},1).to({state:[{t:this.shape_426}]},1).to({state:[{t:this.shape_427}]},1).to({state:[{t:this.shape_428}]},1).to({state:[{t:this.shape_429}]},1).to({state:[{t:this.shape_430}]},1).to({state:[{t:this.shape_431}]},1).to({state:[{t:this.shape_432}]},1).to({state:[{t:this.shape_433}]},1).to({state:[{t:this.shape_434}]},1).to({state:[{t:this.shape_435}]},1).to({state:[{t:this.shape_436}]},1).to({state:[{t:this.shape_437}]},1).to({state:[{t:this.shape_438}]},1).to({state:[{t:this.shape_439}]},1).to({state:[{t:this.shape_440}]},1).to({state:[{t:this.shape_441}]},1).to({state:[{t:this.shape_442}]},1).to({state:[{t:this.shape_443}]},1).to({state:[{t:this.shape_444}]},1).to({state:[{t:this.shape_445}]},1).to({state:[{t:this.shape_446}]},1).to({state:[{t:this.shape_447}]},1).to({state:[{t:this.shape_448}]},1).to({state:[{t:this.shape_449}]},1).to({state:[{t:this.shape_450}]},1).to({state:[{t:this.shape_451}]},1).to({state:[{t:this.shape_452}]},1).to({state:[{t:this.shape_453}]},1).to({state:[{t:this.shape_454}]},1).to({state:[{t:this.shape_455}]},1).to({state:[{t:this.shape_456}]},1).to({state:[{t:this.shape_457}]},1).to({state:[{t:this.shape_458}]},1).to({state:[{t:this.shape_459}]},1).to({state:[{t:this.shape_460}]},1).to({state:[{t:this.shape_461}]},1).to({state:[{t:this.shape_462}]},1).to({state:[{t:this.shape_463}]},1).to({state:[{t:this.shape_464}]},1).to({state:[{t:this.shape_465}]},1).to({state:[{t:this.shape_466}]},1).to({state:[{t:this.shape_467}]},1).to({state:[{t:this.shape_468}]},1).to({state:[{t:this.shape_469}]},1).to({state:[{t:this.shape_470}]},1).to({state:[{t:this.shape_471}]},1).to({state:[{t:this.shape_472}]},1).to({state:[{t:this.shape_473}]},1).to({state:[{t:this.shape_474}]},1).to({state:[{t:this.shape_475}]},1).to({state:[{t:this.shape_476}]},1).to({state:[{t:this.shape_477}]},1).to({state:[{t:this.shape_478}]},1).wait(1));

	// голова
	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f("#B68A76").s().p("AqSIUQkRjdAAk3QAAk3ERjbQERjdGBAAQGCAAERDdQERDbAAE3QAAE3kRDdQkRDbmCAAQmBAAkRjbg");
	this.shape_479.setTransform(1002.9436,226.6227,0.9095,0.9095,7.4747);

	this.timeline.addTween(cjs.Tween.get(this.shape_479).wait(90));

	// ухо_левое
	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#221812").s().p("AgOB2QgwgHgfgnQgegnAGgwQAHgwAngfQAngdAvAHQAxAGAeAmQAeApgHAvQgGAwgnAdQggAagnAAIgPgBg");
	this.shape_480.setTransform(941.0079,167.8461);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f("#221812").s().p("AgIB2QgwgFghglQgggkAEgxQAEgwAlghQAmgfAvAEQAxADAgAlQAgAngEAvQgDAwgmAgQggAegqAAIgLgBg");
	this.shape_481.setTransform(940.6797,168.0595);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#221812").s().p("AgCB2QgwgBgjgkQghgjAAgwQADgxAigiQAkgiAwACQAxABAiAjQAiAlgCAvQAAAxgkAhQgiAhgsAAIgGAAg");
	this.shape_482.setTransform(940.3551,168.28);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f("#221812").s().p("AhRBVQgjghgCgxQgBgwAigkQAigjAxgBQAwgCAkAhQAjAkACAwQABAvgiAkQgiAlgxAAIgDAAQgtAAgkghg");
	this.shape_483.setTransform(940.1,168.5208);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#221812").s().p("AhMBZQglgegEgyQgEgvAggmQAgglAxgEQAwgEAlAfQAlAiAEAwQAEAvggAlQggAngxADIgIABQgqAAgjgeg");
	this.shape_484.setTransform(939.8099,168.7701);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f("#221812").s().p("AhHBeQgngdgHgxQgGgwAegnQAegmAwgHQAwgHAnAeQAoAfAFAwQAHAvgeAnQgeAogxAGIgPABQgmAAghgZg");
	this.shape_485.setTransform(939.5646,169.0413);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#221812").s().p("AhCBhQgpgbgIgwQgJgwAcgpQAcgnAvgJQAxgJAnAbQAqAeAIAvQAJAvgdAoQgbAqgxAIQgKACgLAAQgiAAgggWg");
	this.shape_486.setTransform(939.3,169.338);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f("#221812").s().p("Ag9BkQgpgYgMgwQgLgvAZgqQAagpAwgMQAugMAqAaQArAbAKAvQAMAugaAqQgaArgvALQgOADgNAAQggAAgegTg");
	this.shape_487.setTransform(939.0856,169.634);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#221812").s().p("Ag4BoQgqgXgPgvQgNguAXgsQAYgqAvgOQAtgOArAXQAtAZANAuQANAugXAqQgXAtgvANQgRAFgQAAQgdAAgcgPg");
	this.shape_488.setTransform(938.8716,169.9416);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f("#221812").s().p("AgyBqQgsgUgRgvQgQgtAVgtQAWgrAugRQAtgQAsAVQAtAWAQAuQAQAtgWAsQgUAugvAPQgTAHgTAAQgZAAgagNg");
	this.shape_489.setTransform(938.6699,170.2533);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#221812").s().p("AgtBtQgtgTgTgtQgSgtATgtQATgsAtgUQAsgSAtASQAvAVASAsQATAsgUAtQgSAvguASQgWAJgWAAQgWAAgYgKg");
	this.shape_490.setTransform(938.5,170.6003);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f("#221812").s().p("AgnBvQgugPgVgtQgVgtAQgtQASgtArgWQAtgVAtAQQAuASAVAsQAVAsgRAtQgPAvgtAVQgYALgZAAQgUAAgVgIg");
	this.shape_491.setTransform(938.3173,170.9394);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#221812").s().p("AghBxQgvgNgXgrQgXgsANguQAPgvArgXQArgYAuAOQAwAQAWArQAYAqgPAuQgNAxgsAWQgaAOgcAAQgRAAgSgGg");
	this.shape_492.setTransform(938.177,171.2606);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f("#221812").s().p("AgbBzQgvgLgagqQgZgqALgvQANgvApgaQAqgZAuALQAxANAZApQAZAqgMAuQgLAxgqAZQgcARggAAQgOAAgPgEg");
	this.shape_493.setTransform(938.0481,171.6288);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#221812").s().p("AgVB0QgwgIgcgpQgbgoAJgwQAKgwAogbQAogcAvAJQAxAKAbAoQAcAogKAvQgIAygpAbQgeATgjAAQgLAAgMgCg");
	this.shape_494.setTransform(937.9456,171.9983);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f("#221812").s().p("AgPB1QgwgGgegnQgdgnAGgwQAHgwAngeQAngeAvAHQAyAHAdAnQAdAngHAvQgFAxgoAeQggAXgnAAIgQgBg");
	this.shape_495.setTransform(937.8407,172.3693);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#221812").s().p("AgJB2QgwgEghglQgfgmAEgwQAEgxAmgfQAlggAwAEQAyAFAfAlQAfAlgEAvQgDAzgmAfQghAbgrAAIgKAAg");
	this.shape_496.setTransform(937.7556,172.7506);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f("#221812").s().p("AgDB2QgwgBgigjQgiglABgwQADgwAjgiQAkgiAvACQAzACAhAkQAhAjgCAwQAAAyglAhQghAfgvAAIgEAAg");
	this.shape_497.setTransform(937.7018,173.125);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#221812").s().p("AhRBWQgjgjgBgxQgBgvAigkQAigkAwgBQAyAAAjAiQAiAhABAxQADAygjAiQgiAjgyABIgCABQguAAgjghg");
	this.shape_498.setTransform(937.683,173.5014);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f("#221812").s().p("AhMBaQgmghgDgwQgDgwAgglQAgglAwgEQAygCAkAfQAlAgADAwQAFAyghAkQggAlgyADIgJABQgqAAghgdg");
	this.shape_499.setTransform(937.6764,173.8913);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#221812").s().p("AhIBeQgmgfgHgwQgFgwAegmQAegnAwgHQAygFAlAeQAnAeAFAwQAIAxgfAmQgeAmgxAGIgRACQgmAAgggZg");
	this.shape_500.setTransform(937.6878,174.2796);

	this.shape_501 = new cjs.Shape();
	this.shape_501.graphics.f("#221812").s().p("AhRBWQgjgigBgyQgBgvAigkQAigjAwgCQAyAAAjAiQAiAhABAxQADAygjAiQghAjgyABIgDABQguAAgjghg");
	this.shape_501.setTransform(937.6831,173.5032);

	this.shape_502 = new cjs.Shape();
	this.shape_502.graphics.f("#221812").s().p("AgJB2QgwgEggglQgggmAEgwQAEgwAlggQAmggAvAEQAzAFAfAlQAfAlgEAvQgDAzgmAfQghAbgqAAIgLAAg");
	this.shape_502.setTransform(937.7606,172.7556);

	this.shape_503 = new cjs.Shape();
	this.shape_503.graphics.f("#221812").s().p("AgVB0QgwgIgcgoQgbgpAIgwQAKgwAogbQApgcAuAJQAyAKAbAoQAcAogKAuQgIAygpAbQgdAUgkAAQgKAAgNgCg");
	this.shape_503.setTransform(937.92,172.0372);

	this.shape_504 = new cjs.Shape();
	this.shape_504.graphics.f("#221812").s().p("AghBxQgugNgYgrQgXgrANgvQAPguAqgYQArgYAuAOQAxAPAWArQAYArgPAtQgMAwgsAXQgbAPgcAAQgQAAgTgGg");
	this.shape_504.setTransform(938.177,171.3188);

	this.shape_505 = new cjs.Shape();
	this.shape_505.graphics.f("#221812").s().p("AgsBtQgtgSgUgtQgSgtASgtQATgsAtgUQAtgTAsASQAvAVASAsQATAsgTAtQgSAugtATQgWAJgXAAQgWAAgXgKg");
	this.shape_505.setTransform(938.4625,170.6185);

	this.shape_506 = new cjs.Shape();
	this.shape_506.graphics.f("#221812").s().p("Ag3BoQgrgWgPgvQgNguAWgsQAYgrAvgOQAugPArAXQAsAZAOAuQAOAugYArQgWAsgvAOQgSAFgRAAQgbAAgcgPg");
	this.shape_506.setTransform(938.8449,169.9786);

	this.shape_507 = new cjs.Shape();
	this.shape_507.graphics.f("#221812").s().p("AhBBiQgpgbgKgwQgJgwAcgpQAcgnAvgKQAwgJAoAaQApAeAJAvQAKAvgcAoQgbAqgwAJQgMACgKAAQgjAAgfgVg");
	this.shape_507.setTransform(939.2689,169.3863);

	this.shape_508 = new cjs.Shape();
	this.shape_508.graphics.f("#221812").s().p("AhLBaQgmgegEgxQgEgxAfglQAggmAwgEQAxgFAlAgQAmAhAEAwQAFAwggAkQgfAngxAEIgLABQgpAAgigdg");
	this.shape_508.setTransform(939.75,168.838);

	this.shape_509 = new cjs.Shape();
	this.shape_509.graphics.f("#221812").s().p("AgBB2QgwgBgjgkQgigiAAgwQABgyAjgiQAkghAvAAQAyAAAiAjQAiAlgBAvQAAAxgkAiQghAjgwAAIgCgBg");
	this.shape_509.setTransform(940.3011,168.351);

	this.shape_510 = new cjs.Shape();
	this.shape_510.graphics.f("#221812").s().p("AgMB2QgwgGgfgnQgfgmAFgwQAHgxAmgfQAngdAvAFQAxAGAeAmQAfAogGAvQgFAxgnAdQggAbgoAAIgOgBg");
	this.shape_510.setTransform(940.8961,167.8862);

	this.shape_511 = new cjs.Shape();
	this.shape_511.graphics.f("#221812").s().p("AgYB0QgvgLgbgqQgbgpAKgvQAMgwApgaQApgaAvAKQAwALAaApQAbArgLAuQgLAwgpAZQgeAUggAAQgNAAgNgDg");
	this.shape_511.setTransform(941.5393,167.4914);

	this.shape_512 = new cjs.Shape();
	this.shape_512.graphics.f("#221812").s().p("AgkBwQgugPgXgtQgVgrAOguQARguArgXQAsgVAtAPQAwAQAVArQAWAtgQAuQgPAugsAVQgaAOgbAAQgRAAgTgHg");
	this.shape_512.setTransform(942.2448,167.1778);

	this.shape_513 = new cjs.Shape();
	this.shape_513.graphics.f("#221812").s().p("AgwBsQgrgUgSgvQgSgsAUgtQAVgsAtgTQAtgQAtAUQAtAUARAtQARAvgUAsQgUAsguARQgWAJgUAAQgYAAgYgLg");
	this.shape_513.setTransform(942.9216,166.9033);

	this.shape_514 = new cjs.Shape();
	this.shape_514.graphics.f("#221812").s().p("Ag7BnQgpgZgNgwQgNguAYgrQAagqAvgNQAugLAqAYQArAYANAvQAMAwgZAqQgYAqgvAMQgSAFgPAAQgeAAgbgQg");
	this.shape_514.setTransform(943.6832,166.74);

	this.shape_515 = new cjs.Shape();
	this.shape_515.graphics.f("#221812").s().p("AhFBhQgngdgIgyQgIgvAdgnQAdgoAxgIQAvgHAoAdQAoAcAHAwQAHAygdAmQgbAogxAHQgMACgKAAQgkAAgegWg");
	this.shape_515.setTransform(944.4304,166.5962);

	this.shape_516 = new cjs.Shape();
	this.shape_516.graphics.f("#221812").s().p("AhOBZQgkghgDgyQgDgvAhglQAhgkAxgDQAwgCAkAgQAlAhACAwQADAyghAkQggAkgxACIgKABQgrAAgggeg");
	this.shape_516.setTransform(945.1961,166.5905);

	this.shape_517 = new cjs.Shape();
	this.shape_517.graphics.f("#221812").s().p("AgFB2QgygBggglQgggkACgxQABgwAlgiQAlghAwADQAwADAhAkQAhAkgCAwQgDAygkAgQghAegsAAIgHAAg");
	this.shape_517.setTransform(945.9748,166.6287);

	this.shape_518 = new cjs.Shape();
	this.shape_518.graphics.f("#221812").s().p("AgQB1QgygGgdgpQgcgnAHgwQAHgwAogeQAogcAvAHQAwAHAdAoQAeAogIAuQgIAzgnAcQgfAWglAAQgIAAgKgBg");
	this.shape_518.setTransform(946.6979,166.7591);

	this.shape_519 = new cjs.Shape();
	this.shape_519.graphics.f("#221812").s().p("AgdByQgwgLgZgrQgYgqAMgvQAMgvAqgZQArgZAvAMQAvANAZAqQAZAqgMAuQgOAxgqAYQgbARgeAAQgPAAgQgFg");
	this.shape_519.setTransform(947.4196,166.9751);

	this.shape_520 = new cjs.Shape();
	this.shape_520.graphics.f("#221812").s().p("AgoBvQgvgRgUgtQgUgsARguQARgtAsgVQAtgUAtARQAuARAUAtQAVAsgRAtQgSAvgtAUQgXALgZAAQgTAAgVgIg");
	this.shape_520.setTransform(948.1344,167.2624);

	this.shape_521 = new cjs.Shape();
	this.shape_521.graphics.f("#221812").s().p("AgzBqQgtgVgQgvQgPgtAWgtQAVgrAvgRQAtgPAtAVQArAXAQAuQAQAtgWAsQgXAtguAPQgTAHgSAAQgaAAgZgNg");
	this.shape_521.setTransform(948.7745,167.62);

	this.shape_522 = new cjs.Shape();
	this.shape_522.graphics.f("#221812").s().p("Ag9BkQgsgZgKgxQgKguAagqQAagpAwgMQAvgKAqAaQAoAaALAwQAMAvgaApQgcAqgvALQgOADgMAAQggAAgdgTg");
	this.shape_522.setTransform(949.3773,168.025);

	this.shape_523 = new cjs.Shape();
	this.shape_523.graphics.f("#221812").s().p("Ag0BqQgtgWgPgvQgPgsAXgtQAVgsAvgQQAtgPAtAWQArAXAPAuQAQAugWArQgXAtgvAPQgSAGgSAAQgaAAgagNg");
	this.shape_523.setTransform(948.8325,167.625);

	this.shape_524 = new cjs.Shape();
	this.shape_524.graphics.f("#221812").s().p("AgqBuQgvgRgTgtQgTgtASgtQARguAtgUQAtgTAtARQAtASAUAtQAUAtgSAtQgSAugtAUQgXAKgXAAQgUAAgXgJg");
	this.shape_524.setTransform(948.2135,167.3115);

	this.shape_525 = new cjs.Shape();
	this.shape_525.graphics.f("#221812").s().p("AgfByQgxgNgXgrQgXgqANgwQAOguAqgZQAsgXAuANQAuAOAYArQAYArgNAtQgPAxgqAXQgbAPgcAAQgQAAgRgFg");
	this.shape_525.setTransform(947.5937,167.0378);

	this.shape_526 = new cjs.Shape();
	this.shape_526.graphics.f("#221812").s().p("AgUB0QgygIgbgpQgbgnAJgxQAIgwApgcQAogbAwAIQAwAKAbAoQAdAogJAvQgLAygoAbQgeAVgiAAQgKAAgMgDg");
	this.shape_526.setTransform(946.9455,166.8122);

	this.shape_527 = new cjs.Shape();
	this.shape_527.graphics.f("#221812").s().p("AgJB2QgygDgfgnQgfglAEgxQAFgwAlggQAmgfAwAEQAxAFAfAlQAfAmgEAvQgFAzgmAeQgfAcgpAAIgMgBg");
	this.shape_527.setTransform(946.2493,166.6662);

	this.shape_528 = new cjs.Shape();
	this.shape_528.graphics.f("#221812").s().p("AhTBVQgigjAAgyQgBgvAigjQAkgjAwgBQAwABAjAiQAjAjAAAwQAAAygjAiQghAjgxgBIgDABQgwAAghgig");
	this.shape_528.setTransform(945.5746,166.5531);

	this.shape_529 = new cjs.Shape();
	this.shape_529.graphics.f("#221812").s().p("AhKBcQgmgfgFgyQgFgvAfgmQAfgmAxgFQAwgFAmAgQAmAfAFAwQAEAygfAlQgeAlgxAFIgPABQgoAAgfgbg");
	this.shape_529.setTransform(944.8626,166.5699);

	this.shape_530 = new cjs.Shape();
	this.shape_530.graphics.f("#221812").s().p("AhBBjQgpgcgJgxQgKguAbgpQAcgpAwgKQAvgJApAcQApAcAJAvQAJAxgbAoQgbAogwAJQgOADgMAAQghAAgdgUg");
	this.shape_530.setTransform(944.1623,166.6294);

	this.shape_531 = new cjs.Shape();
	this.shape_531.graphics.f("#221812").s().p("Ag4BoQgqgYgOgvQgOguAXgrQAYgrAvgOQAtgOArAYQAsAXAOAvQANAwgXAqQgXArgvANQgTAGgRAAQgbAAgbgPg");
	this.shape_531.setTransform(943.4814,166.7698);

	this.shape_532 = new cjs.Shape();
	this.shape_532.graphics.f("#221812").s().p("AguBtQgsgTgTguQgSgsATguQATgtAugSQAtgSAsATQAtATATAtQASAvgUAsQgSAtguASQgWAJgWAAQgXAAgXgKg");
	this.shape_532.setTransform(942.8007,166.9493);

	this.shape_533 = new cjs.Shape();
	this.shape_533.graphics.f("#221812").s().p("AgjBxQgtgQgYgsQgWgrAOguQAPgvAsgWQAsgWAtAPQAwAOAWAsQAWAtgPAtQgOAugsAWQgbAPgcAAQgRAAgSgGg");
	this.shape_533.setTransform(942.1449,167.2121);

	this.shape_534 = new cjs.Shape();
	this.shape_534.graphics.f("#221812").s().p("AgYB0QgvgLgbgqQgbgpAKgvQALgwApgbQAqgaAuALQAwAKAbApQAaArgKAuQgLAwgpAaQgeAUghAAQgMAAgNgDg");
	this.shape_534.setTransform(941.527,167.5041);

	this.shape_535 = new cjs.Shape();
	this.shape_535.graphics.f("#221812").s().p("AgNB2QgwgGgfgoQgeglAFgwQAGgyAngeQAngeAvAGQAxAGAeAmQAfApgGAvQgGAwgnAeQggAagmAAIgQgBg");
	this.shape_535.setTransform(940.9393,167.8453);

	this.shape_536 = new cjs.Shape();
	this.shape_536.graphics.f("#221812").s().p("AgCB2QgwgBgjgkQghgjAAgxQACgwAjgjQAkghAwABQAxABAiAkQAiAlgCAvQAAAxgkAhQgiAigsAAIgGgBg");
	this.shape_536.setTransform(940.3551,168.255);

	this.shape_537 = new cjs.Shape();
	this.shape_537.graphics.f("#221812").s().p("AhNBYQglgfgEgxQgDgxAgglQAhgkAxgDQAwgEAlAgQAlAiADAwQAEAwghAkQggAngxACIgIABQgqAAgjgfg");
	this.shape_537.setTransform(939.8588,168.7202);

	this.shape_538 = new cjs.Shape();
	this.shape_538.graphics.f("#221812").s().p("AhEBfQgogbgIgxQgIgwAdgoQAdgnAwgIQAvgIAoAcQApAeAHAwQAJAvgeAoQgbApgxAHIgTACQgkAAghgYg");
	this.shape_538.setTransform(939.3919,169.2138);

	this.shape_539 = new cjs.Shape();
	this.shape_539.graphics.f("#221812").s().p("Ag7BmQgqgZgNgvQgMgvAYgrQAagpAvgNQAvgMAqAYQArAbAMAuQANAvgaApQgYAsgwAMQgPAEgPAAQgeAAgdgRg");
	this.shape_539.setTransform(938.9833,169.7584);

	this.shape_540 = new cjs.Shape();
	this.shape_540.graphics.f("#221812").s().p("AgxBrQgsgUgSguQgQguAUgsQAVgsAugRQAtgRAsAUQAuAXAQAtQASAsgWAtQgUAuguAQQgUAHgUAAQgZAAgZgMg");
	this.shape_540.setTransform(938.6247,170.3351);

	this.shape_541 = new cjs.Shape();
	this.shape_541.graphics.f("#221812").s().p("AgnBvQgugQgVgsQgWgsARguQARguAsgVQAtgVAsAQQAwASAUArQAWAtgRAsQgQAwgsAUQgZAMgZAAQgUAAgVgIg");
	this.shape_541.setTransform(938.2997,170.9516);

	this.shape_542 = new cjs.Shape();
	this.shape_542.graphics.f("#221812").s().p("AgcBzQgvgLgagrQgZgqALgvQANgvAqgZQAqgaAuAMQAxANAZAqQAZAqgMAuQgLAxgrAYQgbARgfAAQgPAAgQgEg");
	this.shape_542.setTransform(938.0602,171.5913);

	this.shape_543 = new cjs.Shape();
	this.shape_543.graphics.f("#221812").s().p("AgRB1QgxgIgdgnQgdgnAHgwQAJgwAngdQAogdAuAHQAzAIAcAnQAdAngIAwQgGAxgpAdQgeAWgmAAQgJAAgKgBg");
	this.shape_543.setTransform(937.8511,172.2601);

	this.shape_544 = new cjs.Shape();
	this.shape_544.graphics.f("#221812").s().p("AgGB2QgwgCgiglQgggkACgxQAEgwAkghQAlggAwACQAyAEAgAkQAhAkgEAwQgBAygmAgQghAdgtAAIgHAAg");
	this.shape_544.setTransform(937.7111,172.9318);

	this.shape_545 = new cjs.Shape();
	this.shape_545.graphics.f("#221812").s().p("AhQBXQgkghgCgyQgBgvAhgkQAhgkAxgCQAygBAjAhQAkAhABAxQADAwgiAkQghAjgyACIgFAAQgtAAgigfg");
	this.shape_545.setTransform(937.6589,173.6333);

	this.shape_546 = new cjs.Shape();
	this.shape_546.graphics.f("#221812").s().p("AgBB2QgxAAgigjQgigjAAgxQACgxAjgiQAjgiAwABQAzABAhAjQAiAkgBAvQAAAygkAiQgiAggxAAIgBAAg");
	this.shape_546.setTransform(937.6781,173.224);

	this.shape_547 = new cjs.Shape();
	this.shape_547.graphics.f("#221812").s().p("AgHB2QgxgDghglQggglADgwQAFgxAkggQAmghAvAEQAzAEAfAlQAhAkgFAwQgCAzgmAfQghAdgsAAIgIgBg");
	this.shape_547.setTransform(937.7145,172.8215);

	this.shape_548 = new cjs.Shape();
	this.shape_548.graphics.f("#221812").s().p("AgOB1QgwgGgfgmQgegnAGgwQAHgwAngeQAmgfAwAGQAyAHAdAnQAeAmgGAvQgFAzgnAdQghAYgnAAIgQgBg");
	this.shape_548.setTransform(937.7829,172.4514);

	this.shape_549 = new cjs.Shape();
	this.shape_549.graphics.f("#221812").s().p("AgUB0QgwgIgcgoQgdgpAJgvQAJgwAogcQApgcAvAIQAxAKAcAoQAcAngJAwQgIAxgpAcQgeAUgkAAQgKAAgMgCg");
	this.shape_549.setTransform(937.8858,172.0541);

	this.shape_550 = new cjs.Shape();
	this.shape_550.graphics.f("#221812").s().p("AgbBzQgvgKgagqQgagqALgvQAMgvApgaQAqgaAvALQAxANAZApQAaAogMAvQgKAxgqAZQgdASggAAQgNAAgQgEg");
	this.shape_550.setTransform(938.0006,171.6902);

	this.shape_551 = new cjs.Shape();
	this.shape_551.graphics.f("#221812").s().p("AggBxQgvgNgYgrQgXgrANgvQAOguArgYQArgYAuAOQAwAPAXArQAYArgOAtQgNAwgsAXQgaAPgdAAQgQAAgSgGg");
	this.shape_551.setTransform(938.1383,171.3188);

	this.shape_552 = new cjs.Shape();
	this.shape_552.graphics.f("#221812").s().p("AgmBvQgvgPgVgtQgVgtAQgtQAQgtAtgWQAsgVAtAQQAwASAUArQAVAsgQAtQgPAwgtAUQgZAMgZAAQgTAAgVgIg");
	this.shape_552.setTransform(938.2671,170.9516);

	this.shape_553 = new cjs.Shape();
	this.shape_553.graphics.f("#221812").s().p("AgtBtQgtgSgTgtQgTguATgsQATgtAtgTQAtgTAtATQAuAUATAtQATArgUAtQgSAwgtARQgWAJgWAAQgXAAgYgKg");
	this.shape_553.setTransform(938.4563,170.594);

	this.shape_554 = new cjs.Shape();
	this.shape_554.graphics.f("#221812").s().p("AgyBrQgtgUgQgvQgQguAVgsQAVgsAugQQAugRAsAVQAuAXAPAuQARAtgWArQgVAuguAQQgTAGgTAAQgaAAgagMg");
	this.shape_554.setTransform(938.6495,170.2495);

	this.shape_555 = new cjs.Shape();
	this.shape_555.graphics.f("#221812").s().p("Ag4BoQgqgXgPgwQgOguAYgrQAXgrAvgOQAvgNArAXQArAZAOAuQAOAugYAqQgWAtgwANQgQAFgRAAQgcAAgdgPg");
	this.shape_555.setTransform(938.825,169.9318);

	this.shape_556 = new cjs.Shape();
	this.shape_556.graphics.f("#221812").s().p("Ag9BkQgqgZgMgwQgLgvAZgqQAbgpAvgLQAvgMAqAaQArAbAKAvQAMAvgaApQgZArgwALQgOADgNAAQggAAgegTg");
	this.shape_556.setTransform(939.069,169.6116);

	this.shape_557 = new cjs.Shape();
	this.shape_557.graphics.f("#221812").s().p("AhCBhQgpgcgJgwQgJgwAcgpQAdgnAwgJQAwgJAnAcQAqAeAIAvQAJAvgcAoQgcAqgwAIQgMACgKAAQgjAAgfgWg");
	this.shape_557.setTransform(939.2985,169.3117);

	this.shape_558 = new cjs.Shape();
	this.shape_558.graphics.f("#221812").s().p("AhIBdQgngdgGgyQgGgvAegoQAegmAxgGQAwgGAmAeQAoAfAGAxQAGAvgeAmQgeAogxAGIgOABQgnAAgigag");
	this.shape_558.setTransform(939.55,169.0091);

	this.shape_559 = new cjs.Shape();
	this.shape_559.graphics.f("#221812").s().p("AhMBZQgmgggEgxQgDgwAgglQAhglAwgDQAwgEAlAgQAmAiADAwQAEAvggAlQggAngxADIgHAAQgrAAgjgeg");
	this.shape_559.setTransform(939.8089,168.7414);

	this.shape_560 = new cjs.Shape();
	this.shape_560.graphics.f("#221812").s().p("AhRBUQgjghgCgxQAAgxAigjQAigjAxgBQAwgBAjAiQAkAkABAwQABAwgiAjQgiAlgxAAQgvAAglgjg");
	this.shape_560.setTransform(940.0778,168.4718);

	this.shape_561 = new cjs.Shape();
	this.shape_561.graphics.f("#221812").s().p("AgCB3QgxgDgigkQgigjABgxQADgxAjgiQAkghAwACQAyACAhAjQAiAmgCAvQgBAxgkAhQgiAhguAAIgEAAg");
	this.shape_561.setTransform(940.3791,168.2248);

	this.shape_562 = new cjs.Shape();
	this.shape_562.graphics.f("#221812").s().p("AgJB2QgwgFghgmQgfglADgwQAGgxAlggQAlgfAwAEQAxAFAgAlQAfAngEAwQgDAxgnAeQggAdgpAAIgMgBg");
	this.shape_562.setTransform(940.705,167.9597);

	this.shape_563 = new cjs.Shape();
	this.shape_563.graphics.f("#221812").s().p("AgPB2QgwgIgegoQgegmAGgwQAIgxAngeQAogcAvAGQAxAHAdAnQAeAqgHAvQgHAwgnAdQggAYglAAQgIAAgKgBg");
	this.shape_563.setTransform(941.0333,167.7467);

	this.shape_564 = new cjs.Shape();
	this.shape_564.graphics.f("#221812").s().p("AgWB0QgvgJgcgqQgcgpAJgvQAKgwApgcQApgaAvAJQAxAKAbAoQAbArgKAuQgJAwgpAbQgdAVgiAAQgLAAgOgDg");
	this.shape_564.setTransform(941.3627,167.5587);
	this.shape_564._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_480}]}).to({state:[{t:this.shape_481}]},1).to({state:[{t:this.shape_482}]},1).to({state:[{t:this.shape_483}]},1).to({state:[{t:this.shape_484}]},1).to({state:[{t:this.shape_485}]},1).to({state:[{t:this.shape_486}]},1).to({state:[{t:this.shape_487}]},1).to({state:[{t:this.shape_488}]},1).to({state:[{t:this.shape_489}]},1).to({state:[{t:this.shape_490}]},1).to({state:[{t:this.shape_491}]},1).to({state:[{t:this.shape_492}]},1).to({state:[{t:this.shape_493}]},1).to({state:[{t:this.shape_494}]},1).to({state:[{t:this.shape_495}]},1).to({state:[{t:this.shape_496}]},1).to({state:[{t:this.shape_497}]},1).to({state:[{t:this.shape_498}]},1).to({state:[{t:this.shape_499}]},1).to({state:[{t:this.shape_500}]},1).to({state:[{t:this.shape_501}]},1).to({state:[{t:this.shape_502}]},1).to({state:[{t:this.shape_503}]},1).to({state:[{t:this.shape_504}]},1).to({state:[{t:this.shape_505}]},1).to({state:[{t:this.shape_506}]},1).to({state:[{t:this.shape_507}]},1).to({state:[{t:this.shape_508}]},1).to({state:[{t:this.shape_509}]},1).to({state:[{t:this.shape_510}]},1).to({state:[{t:this.shape_511}]},1).to({state:[{t:this.shape_512}]},1).to({state:[{t:this.shape_513}]},1).to({state:[{t:this.shape_514}]},1).to({state:[{t:this.shape_515}]},1).to({state:[{t:this.shape_516}]},1).to({state:[{t:this.shape_517}]},1).to({state:[{t:this.shape_518}]},1).to({state:[{t:this.shape_519}]},1).to({state:[{t:this.shape_520}]},1).to({state:[{t:this.shape_521}]},1).to({state:[{t:this.shape_522}]},1).to({state:[{t:this.shape_523}]},1).to({state:[{t:this.shape_524}]},1).to({state:[{t:this.shape_525}]},1).to({state:[{t:this.shape_526}]},1).to({state:[{t:this.shape_527}]},1).to({state:[{t:this.shape_528}]},1).to({state:[{t:this.shape_529}]},1).to({state:[{t:this.shape_530}]},1).to({state:[{t:this.shape_531}]},1).to({state:[{t:this.shape_532}]},1).to({state:[{t:this.shape_533}]},1).to({state:[{t:this.shape_534}]},1).to({state:[{t:this.shape_535}]},1).to({state:[{t:this.shape_536}]},1).to({state:[{t:this.shape_537}]},1).to({state:[{t:this.shape_538}]},1).to({state:[{t:this.shape_539}]},1).to({state:[{t:this.shape_540}]},1).to({state:[{t:this.shape_541}]},1).to({state:[{t:this.shape_542}]},1).to({state:[{t:this.shape_543}]},1).to({state:[{t:this.shape_544}]},1).to({state:[{t:this.shape_545}]},1).to({state:[{t:this.shape_546}]},1).to({state:[{t:this.shape_547}]},1).to({state:[{t:this.shape_548}]},1).to({state:[{t:this.shape_549}]},1).to({state:[{t:this.shape_550}]},1).to({state:[{t:this.shape_551}]},1).to({state:[{t:this.shape_552}]},1).to({state:[{t:this.shape_553}]},1).to({state:[{t:this.shape_554}]},1).to({state:[{t:this.shape_555}]},1).to({state:[{t:this.shape_556}]},1).to({state:[{t:this.shape_557}]},1).to({state:[{t:this.shape_558}]},1).to({state:[{t:this.shape_559}]},1).to({state:[{t:this.shape_560}]},1).to({state:[{t:this.shape_561}]},1).to({state:[{t:this.shape_562}]},1).to({state:[{t:this.shape_563}]},1).to({state:[{t:this.shape_564}]},1).to({state:[{t:this.shape_564}]},1).to({state:[{t:this.shape_564}]},1).to({state:[{t:this.shape_564}]},1).to({state:[{t:this.shape_564}]},1).to({state:[{t:this.shape_564}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_564).wait(84).to({_off:false},0).wait(6));

	// ухо_правое
	this.shape_565 = new cjs.Shape();
	this.shape_565.graphics.f("#221812").s().p("AgOB1QgwgGgfgnQgegnAGgwQAHgwAngeQAngdAvAGQAxAGAeAmQAeApgHAuQgGAwgnAeQgfAZgmAAIgRgBg");
	this.shape_565.setTransform(1075.7079,185.4957);

	this.shape_566 = new cjs.Shape();
	this.shape_566.graphics.f("#221812").s().p("AgVB0QgvgJgcgpQgdgoAJgvQAKgwAogdQApgbAvAJQAxAJAbAoQAcAqgKAvQgIAwgpAbQgeAWgjAAQgKAAgNgDg");
	this.shape_566.setTransform(1075.9123,185.7141);

	this.shape_567 = new cjs.Shape();
	this.shape_567.graphics.f("#221812").s().p("AgbBzQgvgMgagrQgagpAMgvQAMgvAqgaQAqgZAuAMQAwALAZAqQAZArgLAuQgLAwgrAYQgcATggAAQgNAAgPgEg");
	this.shape_567.setTransform(1076.1524,185.9641);

	this.shape_568 = new cjs.Shape();
	this.shape_568.graphics.f("#221812").s().p("AgiBxQgugOgXgsQgXgrANguQAPgvArgXQAsgXAuAPQAuAOAXArQAYAtgPAtQgOAugrAXQgbAPgcAAQgRAAgSgGg");
	this.shape_568.setTransform(1076.3676,186.2375);

	this.shape_569 = new cjs.Shape();
	this.shape_569.graphics.f("#221812").s().p("AgoBvQgtgRgVgtQgVgsARguQARgtAsgVQAtgUAtARQAuAQAUAsQAVAvgRAsQgRAugsATQgZANgZAAQgUAAgUgIg");
	this.shape_569.setTransform(1076.5551,186.5095);

	this.shape_570 = new cjs.Shape();
	this.shape_570.graphics.f("#221812").s().p("AguBtQgsgUgTguQgSgsATgtQAVgtAtgTQAtgRAsATQAtAUASAtQASAugUAsQgSAtguARQgXAKgVAAQgXAAgXgKg");
	this.shape_570.setTransform(1076.7385,186.7799);

	this.shape_571 = new cjs.Shape();
	this.shape_571.graphics.f("#221812").s().p("Ag0BqQgsgWgPgvQgQguAWgrQAWgsAvgQQAtgPAsAWQAsAWAPAuQAPAvgWArQgVAsgvAPQgTAHgTAAQgaAAgZgNg");
	this.shape_571.setTransform(1076.9044,187.07);

	this.shape_572 = new cjs.Shape();
	this.shape_572.graphics.f("#221812").s().p("Ag6BnQgqgZgNgwQgNgtAYgrQAZgrAvgNQAugMArAYQArAYAMAvQAMAxgYApQgYAqgvANQgRAFgQAAQgdAAgbgQg");
	this.shape_572.setTransform(1077.058,187.3878);

	this.shape_573 = new cjs.Shape();
	this.shape_573.graphics.f("#221812").s().p("AhABjQgngagLgxQgLguAbgqQAbgpAwgKQAvgKAoAbQAqAbAKAvQAKAwgbApQgaApgwAJQgPAEgMAAQghAAgdgUg");
	this.shape_573.setTransform(1077.1861,187.6692);

	this.shape_574 = new cjs.Shape();
	this.shape_574.graphics.f("#221812").s().p("AhFBgQgngdgIgxQgIgvAdgoQAegnAwgIQAwgHAmAdQAoAcAIAxQAHAwgdAoQgdAngwAHQgLACgJAAQgkAAgfgXg");
	this.shape_574.setTransform(1077.3066,187.9847);

	this.shape_575 = new cjs.Shape();
	this.shape_575.graphics.f("#221812").s().p("AhKBcQglgfgFgyQgFgvAfgmQAfgmAxgFQAwgEAlAfQAmAfAFAwQAEAygfAlQgeAlgxAFIgPABQgoAAgfgbg");
	this.shape_575.setTransform(1077.3934,188.2949);

	this.shape_576 = new cjs.Shape();
	this.shape_576.graphics.f("#221812").s().p("AhPBYQgjghgDgyQgDgvAiglQAigkAwgCQAwgBAkAhQAlAhABAwQABAyghAjQggAkgxABIgKAAQgrAAgfgeg");
	this.shape_576.setTransform(1077.4891,188.5954);

	this.shape_577 = new cjs.Shape();
	this.shape_577.graphics.f("#221812").s().p("AgBB2QgyABgigkQghgjABgxQAAgwAjgjQAkghAvAAQAxABAiAjQAjAjgBAwQgCAygjAiQghAgguAAIgDAAg");
	this.shape_577.setTransform(1077.551,188.9282);

	this.shape_578 = new cjs.Shape();
	this.shape_578.graphics.f("#221812").s().p("AgHB2QgygCgggmQgfglADgwQADgxAlggQAmggAwADQAwAEAgAlQAhAlgEAvQgFAzgkAfQggAcgqAAIgKAAg");
	this.shape_578.setTransform(1077.5791,189.2645);

	this.shape_579 = new cjs.Shape();
	this.shape_579.graphics.f("#221812").s().p("AgOB1QgxgFgegnQgdgmAGgxQAGgwAngfQAngeAvAGQAwAHAeAnQAeAngGAvQgGAxgnAeQggAZgmAAIgQgCg");
	this.shape_579.setTransform(1077.5986,189.6079);

	this.shape_580 = new cjs.Shape();
	this.shape_580.graphics.f("#221812").s().p("AgUB0QgygIgbgpQgbgoAJgwQAJgwAogcQApgbAvAIQAwAKAbAoQAcAogJAvQgJAygpAbQgdAVgjAAQgKAAgMgDg");
	this.shape_580.setTransform(1077.597,189.97);

	this.shape_581 = new cjs.Shape();
	this.shape_581.graphics.f("#221812").s().p("AgbBzQgwgLgZgqQgZgqALgvQAMgvApgaQAqgZAvALQAwAMAZAqQAZAqgLAuQgNAxgpAZQgcAQgfAAQgNAAgQgDg");
	this.shape_581.setTransform(1077.5833,190.2992);

	this.shape_582 = new cjs.Shape();
	this.shape_582.graphics.f("#221812").s().p("AgiBxQgwgNgWgsQgWgrAOguQAOgvArgYQArgWAuAOQAvAOAXArQAXAsgOAtQgQAwgrAXQgZAOgcAAQgQAAgTgGg");
	this.shape_582.setTransform(1077.5663,190.6487);

	this.shape_583 = new cjs.Shape();
	this.shape_583.graphics.f("#221812").s().p("AgnBvQgvgQgVgtQgTgsAQguQARgtAsgWQAtgUAtARQAuARAUAsQAVAtgRAsQgSAwgsATQgYAMgYAAQgUAAgUgIg");
	this.shape_583.setTransform(1077.4849,190.9748);

	this.shape_584 = new cjs.Shape();
	this.shape_584.graphics.f("#221812").s().p("AgtBtQgvgTgRguQgSgsAUguQATgtAtgSQAugSAsATQAtAUASAtQASAtgTAtQgVAugtARQgVAJgWAAQgWAAgXgKg");
	this.shape_584.setTransform(1077.3865,191.2942);

	this.shape_585 = new cjs.Shape();
	this.shape_585.graphics.f("#221812").s().p("Ag0BqQgtgWgPguQgPguAXgsQAVgsAugQQAugPAsAWQArAWAQAuQAQAugWArQgXAtgvAPQgTAHgRAAQgaAAgagNg");
	this.shape_585.setTransform(1077.3118,191.6242);

	this.shape_586 = new cjs.Shape();
	this.shape_586.graphics.f("#221812").s().p("AgqBuQgvgRgTgtQgSgtARgtQARgtAtgUQAtgUAtARQAtASAUAtQATAtgRAsQgTAvgsATQgXALgYAAQgUAAgWgJg");
	this.shape_586.setTransform(1077.4705,191.0929);

	this.shape_587 = new cjs.Shape();
	this.shape_587.graphics.f("#221812").s().p("AgfByQgxgNgXgrQgXgqANgvQAOgvAqgZQArgXAuANQAvAOAYAqQAYArgOAuQgOAxgrAWQgaAQgdAAQgPAAgRgFg");
	this.shape_587.setTransform(1077.5583,190.5229);

	this.shape_588 = new cjs.Shape();
	this.shape_588.graphics.f("#221812").s().p("AgUB0QgygIgbgpQgbgoAJgwQAJgwAogcQApgbAvAIQAwAKAbAoQAcAogJAvQgJAxgpAcQgdAVgiAAQgLAAgMgDg");
	this.shape_588.setTransform(1077.597,189.9562);

	this.shape_589 = new cjs.Shape();
	this.shape_589.graphics.f("#221812").s().p("AgJB2QgygDgfgnQgeglAEgxQAEgwAlggQAmgfAwAEQAwAFAfAmQAgAlgEAwQgGAxglAfQggAbgoAAIgMAAg");
	this.shape_589.setTransform(1077.599,189.3811);

	this.shape_590 = new cjs.Shape();
	this.shape_590.graphics.f("#221812").s().p("AhTBVQghgjgBgyQAAgvAigjQAigjAxAAQAwAAAjAiQAjAjAAAwQgBAygiAiQgiAjgwgBIgEAAQguAAgighg");
	this.shape_590.setTransform(1077.5003,188.8281);

	this.shape_591 = new cjs.Shape();
	this.shape_591.graphics.f("#221812").s().p("AhKBcQglgfgFgyQgFgvAfgmQAfgmAxgFQAwgEAlAfQAmAfAFAwQAEAygfAlQgfAlgwAFIgPABQgoAAgfgbg");
	this.shape_591.setTransform(1077.3881,188.2949);

	this.shape_592 = new cjs.Shape();
	this.shape_592.graphics.f("#221812").s().p("AhBBiQgogbgKgxQgJguAbgqQAcgoAwgKQAvgIAoAbQApAbAJAwQAJAxgcAoQgbAogwAJQgNADgLAAQgiAAgdgVg");
	this.shape_592.setTransform(1077.2123,187.7768);

	this.shape_593 = new cjs.Shape();
	this.shape_593.graphics.f("#221812").s().p("Ag4BoQgqgXgOgxQgOgtAXgrQAYgrAvgOQAugNArAXQArAYAOAuQANAwgYAqQgWArgwANQgSAGgRAAQgcAAgagPg");
	this.shape_593.setTransform(1076.9916,187.2921);

	this.shape_594 = new cjs.Shape();
	this.shape_594.graphics.f("#221812").s().p("AguBtQgsgUgTguQgSgsATgtQAVgtAtgTQAsgRAtATQAtAUASAtQASAugUAsQgSAtguARQgXAKgVAAQgXAAgXgKg");
	this.shape_594.setTransform(1076.7192,186.7799);

	this.shape_595 = new cjs.Shape();
	this.shape_595.graphics.f("#221812").s().p("AgkBxQgtgQgXgsQgXgsAPgtQAQgvArgWQAtgWAsAPQAwAPAVAsQAWAtgPAtQgPAugrAWQgaAOgcAAQgRAAgTgGg");
	this.shape_595.setTransform(1076.4041,186.3368);

	this.shape_596 = new cjs.Shape();
	this.shape_596.graphics.f("#221812").s().p("AgZBzQgvgLgbgqQgagpAKgvQAMgwApgaQApgaAvALQAwALAaApQAaArgLAuQgKAwgqAZQgdAUghAAQgMAAgOgEg");
	this.shape_596.setTransform(1076.0724,185.9017);

	this.shape_597 = new cjs.Shape();
	this.shape_597.graphics.f("#221812").s().p("AgOB1QgwgGgegoQgegmAGgwQAGgwAngeQAngdAvAGQAxAGAeAmQAeApgHAvQgGAwgnAdQgfAZgmAAIgRgBg");
	this.shape_597.setTransform(1075.6829,185.4957);

	this.shape_598 = new cjs.Shape();
	this.shape_598.graphics.f("#221812").s().p("AgDB2QgwgCgigkQghgjABgxQACgwAkgiQAkghAvACQAyABAhAkQAiAlgDAwQgBAwgkAhQghAggsAAIgHAAg");
	this.shape_598.setTransform(1075.2321,185.131);

	this.shape_599 = new cjs.Shape();
	this.shape_599.graphics.f("#221812").s().p("AhNBYQglgggDgxQgCgxAggkQAhgkAwgDQAwgDAlAgQAlAjACAwQADAvggAkQggAngyABIgHAAQgqAAgjgeg");
	this.shape_599.setTransform(1074.7818,184.7959);

	this.shape_600 = new cjs.Shape();
	this.shape_600.graphics.f("#221812").s().p("AhFBfQgngdgIgwQgHgwAcgnQAegnAwgIQAvgHAoAdQAoAeAHAwQAHAvgdAnQgcApgxAGIgSABQgkAAghgXg");
	this.shape_600.setTransform(1074.3158,184.4901);

	this.shape_601 = new cjs.Shape();
	this.shape_601.graphics.f("#221812").s().p("Ag8BlQgpgZgNgwQgLguAYgrQAagpAvgMQAvgMApAZQArAbAMAvQAMAugaApQgYAsgwALQgPADgOAAQgfAAgdgRg");
	this.shape_601.setTransform(1073.8216,184.2591);

	this.shape_602 = new cjs.Shape();
	this.shape_602.graphics.f("#221812").s().p("AgyBqQgsgVgRguQgPgtAUgtQAWgrAugQQAtgRAsAVQAtAXAQAtQAQAtgVAsQgVAuguAPQgUAHgUAAQgZAAgZgNg");
	this.shape_602.setTransform(1073.2995,184.0783);

	this.shape_603 = new cjs.Shape();
	this.shape_603.graphics.f("#221812").s().p("AgoBuQgugPgVgtQgUgtARgtQARguAtgUQAsgUAtAQQAvATAUArQAUAtgRAsQgQAvgtAUQgYAKgYAAQgUAAgWgIg");
	this.shape_603.setTransform(1072.73,183.9153);

	this.shape_604 = new cjs.Shape();
	this.shape_604.graphics.f("#221812").s().p("AgeByQgugMgagqQgYgrAMgvQAOguAqgZQArgYAtAMQAwAOAZAqQAYAqgNAtQgMAxgqAYQgcAPgeAAQgPAAgRgEg");
	this.shape_604.setTransform(1072.164,183.8418);

	this.shape_605 = new cjs.Shape();
	this.shape_605.graphics.f("#221812").s().p("AgTB1QgwgIgdgoQgbgoAHgwQAJgvAngdQApgcAuAIQAyAJAcAoQAcAngJAvQgGAxgpAcQgfAVglAAQgJAAgLgBg");
	this.shape_605.setTransform(1071.612,183.7939);

	this.shape_606 = new cjs.Shape();
	this.shape_606.graphics.f("#221812").s().p("AgIB2QgwgDghglQgggmAEgwQAEgwAlggQAlggAvADQAzAFAfAlQAgAkgEAwQgDAxgmAgQggAcgsAAIgJAAg");
	this.shape_606.setTransform(1071.0601,183.8252);

	this.shape_607 = new cjs.Shape();
	this.shape_607.graphics.f("#221812").s().p("AhRBVQgjgigBgxQgBgvAigkQAigkAxAAQAxAAAjAhQAjAhAAAxQADAygjAiQgiAjgyABIgDAAQguAAgighg");
	this.shape_607.setTransform(1070.483,183.9032);

	this.shape_608 = new cjs.Shape();
	this.shape_608.graphics.f("#221812").s().p("AgHB2QgxgDggglQggglADgwQAEgwAkghQAlggAwADQAyAFAgAkQAfAkgDAwQgCAygmAgQghAcgsAAIgIAAg");
	this.shape_608.setTransform(1071.0046,183.8254);

	this.shape_609 = new cjs.Shape();
	this.shape_609.graphics.f("#221812").s().p("AgRB0QgwgGgegoQgcgoAHgwQAIgwAogcQAngdAvAHQAyAJAcAnQAdAngIAvQgHAygoAcQgfAWglAAQgJAAgKgCg");
	this.shape_609.setTransform(1071.5345,183.8022);

	this.shape_610 = new cjs.Shape();
	this.shape_610.graphics.f("#221812").s().p("AgcByQgvgLgagqQgYgqALgvQAMguAqgaQAqgZAuALQAwANAaAqQAZApgMAuQgLAxgrAZQgbAQgfAAQgOAAgRgEg");
	this.shape_610.setTransform(1072.0742,183.8296);

	this.shape_611 = new cjs.Shape();
	this.shape_611.graphics.f("#221812").s().p("AglBwQgvgQgVgsQgWgsAQgtQAQguAsgWQAsgVAtAPQAwASAVArQAVArgQAtQgPAwgsAVQgZALgaAAQgTAAgUgGg");
	this.shape_611.setTransform(1072.5713,183.8963);

	this.shape_612 = new cjs.Shape();
	this.shape_612.graphics.f("#221812").s().p("AgvBsQgsgTgTguQgRgtATgtQAVgsAtgSQAtgSAsAUQAuAVARAuQASAsgUAsQgUAugtARQgVAHgUAAQgYAAgZgKg");
	this.shape_612.setTransform(1073.1194,183.9966);

	this.shape_613 = new cjs.Shape();
	this.shape_613.graphics.f("#221812").s().p("Ag4BnQgrgXgOgvQgNguAXgsQAYgqAvgNQAugOArAXQArAaANAuQAPAtgZArQgXAsgvANQgRAFgQAAQgcAAgcgQg");
	this.shape_613.setTransform(1073.6213,184.1785);

	this.shape_614 = new cjs.Shape();
	this.shape_614.graphics.f("#221812").s().p("AhBBiQgogbgKgwQgJgvAbgpQAcgpAvgJQAvgJApAbQApAcAJAwQAKAvgcAoQgbAqgwAIQgMACgLAAQgiAAgfgUg");
	this.shape_614.setTransform(1074.0941,184.3873);

	this.shape_615 = new cjs.Shape();
	this.shape_615.graphics.f("#221812").s().p("AhJBbQgmgegGgxQgEgvAegnQAfglAxgFQAwgGAlAfQAnAgAFAwQAFAvgfAmQgeAogxAEIgMAAQgoAAgigbg");
	this.shape_615.setTransform(1074.5375,184.6299);

	this.shape_616 = new cjs.Shape();
	this.shape_616.graphics.f("#221812").s().p("AhRBUQgjghgBgxQgBgwAigkQAigiAxgBQAwgCAjAiQAkAkAAAwQACAvgjAjQghAlgxAAIgDAAQguAAgjgig");
	this.shape_616.setTransform(1074.9778,184.9232);

	this.shape_617 = new cjs.Shape();
	this.shape_617.graphics.f("#221812").s().p("AgHB2QgwgEghglQggglADgwQAEgwAkghQAlggAwAEQAxADAgAkQAgAngDAvQgDAwglAgQggAegqAAIgLAAg");
	this.shape_617.setTransform(1075.4042,185.2588);

	this.shape_618 = new cjs.Shape();
	this.shape_618.graphics.f("#221812").s().p("AgRB1QgwgIgdgpQgdgnAHgvQAIgwAngeQAogbAvAHQAxAHAcAnQAeAqgIAuQgIAwgnAdQgfAYglAAQgJAAgKgCg");
	this.shape_618.setTransform(1075.7913,185.6132);

	this.shape_619 = new cjs.Shape();
	this.shape_619.graphics.f("#221812").s().p("AgbByQgvgMgagqQgZgpALgvQAMgwAqgaQAqgYAuAMQAwALAZAqQAaArgMAvQgLAvgrAZQgcASgfAAQgOAAgPgFg");
	this.shape_619.setTransform(1076.1383,186);

	this.shape_620 = new cjs.Shape();
	this.shape_620.graphics.f("#221812").s().p("AglBwQgugRgWgsQgVgsAPgtQAQgvAsgVQAsgVAtAQQAuAQAWArQAWAtgRAtQgPAugsAVQgZAOgbAAQgSAAgTgHg");
	this.shape_620.setTransform(1076.4704,186.4108);

	this.shape_621 = new cjs.Shape();
	this.shape_621.graphics.f("#221812").s().p("AgvBsQgsgUgSguQgRgsATgtQATgtAugSQAtgRAsAUQAtATASAuQARAugUAsQgSAtguARQgWAJgVAAQgYAAgXgLg");
	this.shape_621.setTransform(1076.7569,186.8288);

	this.shape_622 = new cjs.Shape();
	this.shape_622.graphics.f("#221812").s().p("Ag4BoQgqgYgOgwQgOgtAYgrQAYgsAvgNQAtgNArAYQArAXAOAvQANAwgYAqQgXAqgvANQgSAGgRAAQgcAAgagPg");
	this.shape_622.setTransform(1076.9952,187.2928);

	this.shape_623 = new cjs.Shape();
	this.shape_623.graphics.f("#221812").s().p("AhBBiQgogbgKgxQgJgvAagoQAcgpAwgKQAvgJAoAcQAqAbAJAwQAIAwgbAoQgbApgvAIQgOAEgMAAQghAAgdgVg");
	this.shape_623.setTransform(1077.2014,187.7544);

	this.shape_624 = new cjs.Shape();
	this.shape_624.graphics.f("#221812").s().p("AhJBdQgmgfgFgyQgFgvAegmQAfgmAwgGQAwgEAmAeQAmAfAFAwQAFAygfAlQgeAmgwAFIgPABQgoAAgfgag");
	this.shape_624.setTransform(1077.3682,188.2447);

	this.shape_625 = new cjs.Shape();
	this.shape_625.graphics.f("#221812").s().p("AhRBWQgigigCgyQAAgvAhgkQAigjAxgBQAwgBAjAiQAjAiABAxQAAAxgiAjQghAjgxAAIgGAAQgtAAggggg");
	this.shape_625.setTransform(1077.4996,188.733);

	this.shape_626 = new cjs.Shape();
	this.shape_626.graphics.f("#221812").s().p("AgHB2QgygCgfgmQgggkADgxQADgxAlggQAlggAwADQAxAEAfAkQAhAlgEAwQgDAyglAfQghAdgqAAIgJAAg");
	this.shape_626.setTransform(1077.554,189.2591);

	this.shape_627 = new cjs.Shape();
	this.shape_627.graphics.f("#221812").s().p("AgRB1QgygHgcgoQgbgnAHgwQAHgwAngeQAogcAwAHQAvAIAdAoQAdAngHAvQgJAygnAcQgfAXgkAAQgJAAgKgCg");
	this.shape_627.setTransform(1077.598,189.7687);

	this.shape_628 = new cjs.Shape();
	this.shape_628.graphics.f("#221812").s().p("AgbBzQgxgLgZgrQgYgpAMgwQALgvAqgaQAqgYAuALQAwAMAZAqQAZAqgMAuQgMAxgqAYQgcASgfAAQgNAAgPgEg");
	this.shape_628.setTransform(1077.5807,190.3216);

	this.shape_629 = new cjs.Shape();
	this.shape_629.graphics.f("#221812").s().p("AglBwQgwgPgUgsQgVgsAQguQAQguArgWQAtgWAtAQQAuAQAVAsQAWAsgQAtQgRAwgsAUQgZANgZAAQgSAAgUgHg");
	this.shape_629.setTransform(1077.4909,190.8289);

	this.shape_630 = new cjs.Shape();
	this.shape_630.graphics.f("#221812").s().p("AgvBsQgtgUgSgtQgQgtAUgtQATgsAtgTQAugRAsATQAtAVARAtQASAsgUAtQgVAugtARQgVAJgVAAQgXAAgYgLg");
	this.shape_630.setTransform(1077.3784,191.3569);

	this.shape_631 = new cjs.Shape();
	this.shape_631.graphics.f("#221812").s().p("AgnBvQgvgQgUgtQgUgsARguQAQgtAsgWQAtgUAtAQQAtASAVAsQAUAsgQAtQgSAvgsAUQgYAMgYAAQgUAAgUgIg");
	this.shape_631.setTransform(1077.4774,190.9548);

	this.shape_632 = new cjs.Shape();
	this.shape_632.graphics.f("#221812").s().p("AggBxQgwgMgXgsQgWgqANgvQANgvArgYQArgXAuANQAvAOAXArQAYArgOAtQgPAwgqAYQgaAPgdAAQgPAAgSgGg");
	this.shape_632.setTransform(1077.5432,190.5516);

	this.shape_633 = new cjs.Shape();
	this.shape_633.graphics.f("#221812").s().p("AgYB0QgxgKgagpQgZgpAKgwQAKgvApgbQAqgbAuAKQAwAMAaAoQAbAqgLAuQgMAxgoAaQgdATghAAQgMAAgNgDg");
	this.shape_633.setTransform(1077.5939,190.1372);

	this.shape_634 = new cjs.Shape();
	this.shape_634.graphics.f("#221812").s().p("AgRB1QgxgGgdgoQgbgnAGgwQAHgwAngeQAogdAvAHQAwAHAdAoQAdAngHAvQgIAygnAcQgeAXgkAAQgJAAgLgBg");
	this.shape_634.setTransform(1077.605,189.7258);

	this.shape_635 = new cjs.Shape();
	this.shape_635.graphics.f("#221812").s().p("AgIB2QgygDgfgmQgfgkAEgxQADgxAlggQAmggAvAEQAxAEAfAlQAhAmgFAvQgEAyglAfQggAdgpAAIgLgBg");
	this.shape_635.setTransform(1077.5844,189.3158);

	this.shape_636 = new cjs.Shape();
	this.shape_636.graphics.f("#221812").s().p("AAAB2QgyABgigkQghgjAAgwQAAgxAjgjQAkghAvgBQAxACAiAjQAiAiAAAwQgCAzgiAhQgiAiguAAIgCgBg");
	this.shape_636.setTransform(1077.525,188.9014);

	this.shape_637 = new cjs.Shape();
	this.shape_637.graphics.f("#221812").s().p("AhOBZQgjghgDgyQgDgvAgglQAhgkAxgDQAvgCAkAgQAlAhADAwQACAyghAjQgfAlgxACIgLAAQgqAAgggdg");
	this.shape_637.setTransform(1077.4459,188.5208);

	this.shape_638 = new cjs.Shape();
	this.shape_638.graphics.f("#221812").s().p("AhIBeQglgegHgyQgGgvAegnQAegmAxgHQAvgFAmAeQAnAeAGAwQAGAygeAlQgdAngxAFIgSACQgmAAgfgZg");
	this.shape_638.setTransform(1077.3419,188.1373);

	this.shape_639 = new cjs.Shape();
	this.shape_639.graphics.f("#221812").s().p("AhBBiQgogbgKgxQgJguAbgqQAcgoAvgKQAvgIApAbQAoAcAKAvQAIAxgbAoQgbAogwAJQgNADgLAAQgiAAgdgVg");
	this.shape_639.setTransform(1077.2031,187.7754);

	this.shape_640 = new cjs.Shape();
	this.shape_640.graphics.f("#221812").s().p("Ag6BnQgpgZgNgwQgOguAZgrQAZgqAvgNQAugMAqAZQArAYAMAvQAMAxgYApQgYAqgvAMQgRAFgPAAQgeAAgbgQg");
	this.shape_640.setTransform(1077.0325,187.3921);

	this.shape_641 = new cjs.Shape();
	this.shape_641.graphics.f("#221812").s().p("AgzBqQgqgVgRgwQgRgsAWgtQAXgrAtgRQAugPArAWQAtAVAPAvQAPAvgVArQgWArgtAQQgVAHgSAAQgaAAgZgNg");
	this.shape_641.setTransform(1076.85,187.049);

	this.shape_642 = new cjs.Shape();
	this.shape_642.graphics.f("#221812").s().p("AgsBtQgtgSgTgvQgSgsARgtQAUgtAtgTQAsgSAtASQAtATATAtQATAtgTAtQgSAtgtASQgYALgWAAQgWAAgWgKg");
	this.shape_642.setTransform(1076.6747,186.7065);

	this.shape_643 = new cjs.Shape();
	this.shape_643.graphics.f("#221812").s().p("AgkBwQgugQgWgsQgWgsAPgtQAQgvAsgWQArgVAtAQQAwAPAVAsQAWAtgQAtQgPAugsAVQgaAOgbAAQgRAAgTgHg");
	this.shape_643.setTransform(1076.4448,186.3862);

	this.shape_644 = new cjs.Shape();
	this.shape_644.graphics.f("#221812").s().p("AgcByQgvgMgZgrQgagqANgvQANgvApgZQArgYAuAMQAwAMAYAqQAZAtgNAtQgMAvgqAYQgcASgeAAQgOAAgQgFg");
	this.shape_644.setTransform(1076.1777,186.0638);

	this.shape_645 = new cjs.Shape();
	this.shape_645.graphics.f("#221812").s().p("AgVB0QgvgKgcgpQgcgnAJgwQAKgwAngcQApgbAvAJQAxAKAbAoQAbAqgJAuQgIAwgpAbQgeAWgiAAQgLAAgNgDg");
	this.shape_645.setTransform(1075.9122,185.7503);

	this.shape_646 = new cjs.Shape();
	this.shape_646.graphics.f("#221812").s().p("AgNB1QgwgGgfgnQgegmAGgwQAGgwAmgfQAngdAvAFQAxAGAeAmQAfApgHAuQgFAwgnAeQgfAagnAAIgQgBg");
	this.shape_646.setTransform(1075.6387,185.4618);

	this.shape_647 = new cjs.Shape();
	this.shape_647.graphics.f("#221812").s().p("AgFB2QgwgDgiglQgggkACgwQADgwAkgiQAlgfAvACQAxADAhAjQAhAngDAvQgCAxglAfQggAfgsAAIgIAAg");
	this.shape_647.setTransform(1075.3091,185.1851);

	this.shape_648 = new cjs.Shape();
	this.shape_648.graphics.f("#221812").s().p("AhRBUQgjghgBgxQAAgxAhgjQAjgiAwgBQAxgBAiAiQAkAkAAAwQACAwgjAiQghAlgygBIgCAAQguAAgjgig");
	this.shape_648.setTransform(1074.9781,184.926);

	this.shape_649 = new cjs.Shape();
	this.shape_649.graphics.f("#221812").s().p("AhLBZQgmgegEgyQgEgvAggmQAfglAxgEQAwgEAlAfQAmAhAEAxQAEAvggAlQgfAngxADIgKAAQgpAAgigdg");
	this.shape_649.setTransform(1074.6602,184.7188);
	this.shape_649._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_565}]}).to({state:[{t:this.shape_566}]},1).to({state:[{t:this.shape_567}]},1).to({state:[{t:this.shape_568}]},1).to({state:[{t:this.shape_569}]},1).to({state:[{t:this.shape_570}]},1).to({state:[{t:this.shape_571}]},1).to({state:[{t:this.shape_572}]},1).to({state:[{t:this.shape_573}]},1).to({state:[{t:this.shape_574}]},1).to({state:[{t:this.shape_575}]},1).to({state:[{t:this.shape_576}]},1).to({state:[{t:this.shape_577}]},1).to({state:[{t:this.shape_578}]},1).to({state:[{t:this.shape_579}]},1).to({state:[{t:this.shape_580}]},1).to({state:[{t:this.shape_581}]},1).to({state:[{t:this.shape_582}]},1).to({state:[{t:this.shape_583}]},1).to({state:[{t:this.shape_584}]},1).to({state:[{t:this.shape_585}]},1).to({state:[{t:this.shape_586}]},1).to({state:[{t:this.shape_587}]},1).to({state:[{t:this.shape_588}]},1).to({state:[{t:this.shape_589}]},1).to({state:[{t:this.shape_590}]},1).to({state:[{t:this.shape_591}]},1).to({state:[{t:this.shape_592}]},1).to({state:[{t:this.shape_593}]},1).to({state:[{t:this.shape_594}]},1).to({state:[{t:this.shape_595}]},1).to({state:[{t:this.shape_596}]},1).to({state:[{t:this.shape_597}]},1).to({state:[{t:this.shape_598}]},1).to({state:[{t:this.shape_599}]},1).to({state:[{t:this.shape_600}]},1).to({state:[{t:this.shape_601}]},1).to({state:[{t:this.shape_602}]},1).to({state:[{t:this.shape_603}]},1).to({state:[{t:this.shape_604}]},1).to({state:[{t:this.shape_605}]},1).to({state:[{t:this.shape_606}]},1).to({state:[{t:this.shape_607}]},1).to({state:[{t:this.shape_608}]},1).to({state:[{t:this.shape_609}]},1).to({state:[{t:this.shape_610}]},1).to({state:[{t:this.shape_611}]},1).to({state:[{t:this.shape_612}]},1).to({state:[{t:this.shape_613}]},1).to({state:[{t:this.shape_614}]},1).to({state:[{t:this.shape_615}]},1).to({state:[{t:this.shape_616}]},1).to({state:[{t:this.shape_617}]},1).to({state:[{t:this.shape_618}]},1).to({state:[{t:this.shape_619}]},1).to({state:[{t:this.shape_620}]},1).to({state:[{t:this.shape_621}]},1).to({state:[{t:this.shape_622}]},1).to({state:[{t:this.shape_623}]},1).to({state:[{t:this.shape_624}]},1).to({state:[{t:this.shape_625}]},1).to({state:[{t:this.shape_626}]},1).to({state:[{t:this.shape_627}]},1).to({state:[{t:this.shape_628}]},1).to({state:[{t:this.shape_629}]},1).to({state:[{t:this.shape_630}]},1).to({state:[{t:this.shape_631}]},1).to({state:[{t:this.shape_632}]},1).to({state:[{t:this.shape_633}]},1).to({state:[{t:this.shape_634}]},1).to({state:[{t:this.shape_635}]},1).to({state:[{t:this.shape_636}]},1).to({state:[{t:this.shape_637}]},1).to({state:[{t:this.shape_638}]},1).to({state:[{t:this.shape_639}]},1).to({state:[{t:this.shape_640}]},1).to({state:[{t:this.shape_641}]},1).to({state:[{t:this.shape_642}]},1).to({state:[{t:this.shape_643}]},1).to({state:[{t:this.shape_644}]},1).to({state:[{t:this.shape_645}]},1).to({state:[{t:this.shape_646}]},1).to({state:[{t:this.shape_647}]},1).to({state:[{t:this.shape_648}]},1).to({state:[{t:this.shape_649}]},1).to({state:[{t:this.shape_649}]},1).to({state:[{t:this.shape_649}]},1).to({state:[{t:this.shape_649}]},1).to({state:[{t:this.shape_649}]},1).to({state:[{t:this.shape_649}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_649).wait(84).to({_off:false},0).wait(6));

	// тело
	this.shape_650 = new cjs.Shape();
	this.shape_650.graphics.f("#946652").s().p("AmzR6QjahLiXinQiVikg+jyQgyjEAAkdQAAjpB6j4QBojWCyjFQCqi7CAhEQCThPDZABQDYAACqBfQCTBRCtC+QCmC3BeDgQBjDsAADyQAAE8gcCLQgrDdiRCfQiYCojvBWQjWBOj0AAQj4gBi8g/g");
	this.shape_650.setTransform(980.813,374.157,1,1,7.4752);

	this.timeline.addTween(cjs.Tween.get(this.shape_650).wait(90));

	// синий_фон
	this.shape_651 = new cjs.Shape();
	this.shape_651.graphics.f("#1D3748").s().p("EgxNA2xMAAAhthMBibAAAMAAABthg");
	this.shape_651.setTransform(959.9797,359.9851,1.0158,1.027);

	this.timeline.addTween(cjs.Tween.get(this.shape_651).wait(90));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(639.8,360,640.2,360);
// library properties:
lib.properties = {
	id: 'EC156087ECED1044ABDFA57C7F9AB315',
	width: 1280,
	height: 720,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bone_atlas_1.png", id:"bone_atlas_1"},
		{src:"images/bone_atlas_2.png", id:"bone_atlas_2"}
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
an.compositions['EC156087ECED1044ABDFA57C7F9AB315'] = {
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