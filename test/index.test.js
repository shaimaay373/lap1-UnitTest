import { expect } from "chai";
import { capitalizeText , createArray ,CheckPositivity ,Mult} from "../index.js";

describe("capitalizeText Function", () => {

 
  it("should return a string when input is string", () => {
    const result = capitalizeText("hamada");
    expect(result).to.be.a("string");
  });


  it("should capitalize the input string", () => {
    const result = capitalizeText("hamada");
    expect(result).to.equal("HAMADA");
  });

  
  it("should throw TypeError if input is not string", () => {
    expect(() => capitalizeText(12)).to.throw(TypeError, "parameter should be string");
  });

  
  it("should accept only one parameter", () => {
    expect(capitalizeText.length).to.equal(1);
  });

});

//* problem 2
describe("createArray Function" , ()=>{
     before(function(done){
    setTimeout(() => {
      done();
    }, 5000);
  });
    it("should return array", () => {
    expect(createArray(3)).to.be.an("array");
  });
    it("should return array of length 3 and include 1", () => {
    const result = createArray(3);
    expect(result.length).to.equal(3);
    result.should.include(1);
  });
    it("assert test", () => {
    const result = createArray(5);
    assert.isArray(result);
    assert.lengthOf(result, 5);
  });
    it("pending test");

});

describe("Objects compare", () => {

  let obj = {id:1}
  let obj1 = {x:obj}
  let obj2 = {x:obj}

  it("expect deep equal", () => {
    expect(obj1).to.deep.equal(obj2);
  });

  it("should deep equal", () => {
    obj1.should.deep.equal(obj2);
  });

  it("assert deep equal", () => {
    assert.deepEqual(obj1, obj2);
  });

});
///////////////////////////////////////////////////////////////
function CheckPositivity(x){
  if(x>0){
    return true
  }else{
    return false
  }
}

describe("CheckPositivity", () => {

  it("x = 4", () => {
    expect(CheckPositivity(4)).to.be.true;
  });

  it("x = -1", () => {
    CheckPositivity(-1).should.be.false;
  });

  it("x = 0", () => {
    assert.isFalse(CheckPositivity(0));
  });

});
///////////////////////////////////////////////////////////////////////////////////////////
describe("MathUtils", () => {

  it("has sum and sub", () => {
    assert.exists(MathUtils.prototype.sum);
    assert.exists(MathUtils.sub);
  });

  it("instance of MathUtils", () => {
    const obj = new MathUtils();
    assert.instanceOf(obj, MathUtils);
  });

  it("only 2 params and numbers", () => {
    const obj = new MathUtils();

    assert.throws(() => obj.sum(1), Error);
    assert.throws(() => obj.sum(1,"a"), Error);
  });
});
///////////////////////////////////////////////////////////////////////////////////////////////
describe("Mult", () => {

  it("x > 0", () => {
    assert.throws(() => Mult(0), Error);
  });

  it("result > 0", () => {
    const result = Mult(5);
    assert.isAbove(result, 0);
  });

});
/////////////////////////////////////////////////////////////////////////////////////////
describe("Nested Object", () => {

  let obj3 = {a: {b: [{x: 1}]}}

  it("check nested value", () => {
    assert.deepInclude(obj3.a.b, {x:1});
  });

});