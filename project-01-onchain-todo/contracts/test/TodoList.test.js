const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TodoList", function () {
  let todoList;

  beforeEach(async function () {
    const Factory = await ethers.getContractFactory("TodoList");
    todoList = await Factory.deploy();
    await todoList.waitForDeployment();
  });

  it("should add a todo", async function () {
    const [alice] = await ethers.getSigners();

    await expect(todoList.connect(alice).addTodo("Learn Solidity"))
      .to.emit(todoList, "TodoAdded")
      .withArgs(0, alice.address, "Learn Solidity");

    expect(await todoList.getTodoCount()).to.equal(1);

    const todo = await todoList.getTodo(0);
    expect(todo.content).to.equal("Learn Solidity");
    expect(todo.completed).to.equal(false);
    expect(todo.owner).to.equal(alice.address);
  });

  it("should reject empty content", async function () {
    const [alice] = await ethers.getSigners();
    await expect(todoList.connect(alice).addTodo("")).to.be.revertedWith(
      "Content cannot be empty"
    );
  });

  it("should reject content longer than 100 characters", async function () {
    const [alice] = await ethers.getSigners();
    const longContent = "a".repeat(101);
    await expect(
      todoList.connect(alice).addTodo(longContent)
    ).to.be.revertedWith("Content too long");
  });

  it("should toggle todo completion", async function () {
    const [alice] = await ethers.getSigners();
    await todoList.connect(alice).addTodo("Deploy to Sepolia");

    await expect(todoList.connect(alice).toggleTodo(0))
      .to.emit(todoList, "TodoToggled")
      .withArgs(0, true);

    const todo = await todoList.getTodo(0);
    expect(todo.completed).to.equal(true);
  });

  it("should only allow owner to toggle", async function () {
    const [alice, bob] = await ethers.getSigners();
    await todoList.connect(alice).addTodo("Alice's task");

    await expect(todoList.connect(bob).toggleTodo(0)).to.be.revertedWith(
      "Not your todo"
    );
  });

  it("should return user's todos via getMyTodos", async function () {
    const [alice, bob] = await ethers.getSigners();

    await todoList.connect(alice).addTodo("Task A");
    await todoList.connect(alice).addTodo("Task B");
    await todoList.connect(bob).addTodo("Bob's task");

    const aliceTodos = await todoList.connect(alice).getMyTodos();
    expect(aliceTodos.length).to.equal(2);
    expect(aliceTodos[0].content).to.equal("Task A");
    expect(aliceTodos[1].content).to.equal("Task B");

    const bobTodos = await todoList.connect(bob).getMyTodos();
    expect(bobTodos.length).to.equal(1);
    expect(bobTodos[0].content).to.equal("Bob's task");
  });
});
