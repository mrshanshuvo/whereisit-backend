const { describe, it, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { canModifyInventoryItem } = require("../lib/authorization");

describe("Inventory item authorization (PATCH /inventory/:id)", () => {
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalNodeEnv;
  });

  const item = {
    _id: "item-1",
    userId: "user-owner",
    contactEmail: "owner@example.com",
    title: "Lost Keys",
  };

  it("allows the item owner (matching contactEmail or userId) to update", () => {
    assert.equal(
      canModifyInventoryItem(item, { _id: "user-owner", email: "owner@example.com", isAdmin: false }),
      true
    );
    assert.equal(
      canModifyInventoryItem(item, { _id: "other-id", email: "owner@example.com", isAdmin: false }),
      true
    );
    assert.equal(
      canModifyInventoryItem(item, { _id: "user-owner", email: "alt@example.com", isAdmin: false }),
      true
    );
  });

  it("rejects another authenticated user who does not own the item", () => {
    process.env.NODE_ENV = "production";
    assert.equal(
      canModifyInventoryItem(item, { _id: "user-other", email: "other@example.com", isAdmin: false }),
      false
    );
  });

  it("rejects unauthenticated requests (missing user)", () => {
    assert.equal(canModifyInventoryItem(item, null), false);
    assert.equal(canModifyInventoryItem(item, undefined), false);
  });

  it("does NOT bypass ownership checks when NODE_ENV is development", () => {
    process.env.NODE_ENV = "development";
    assert.equal(
      canModifyInventoryItem(item, { _id: "user-other", email: "other@example.com", isAdmin: false }),
      false
    );
  });

  it("preserves administrative permissions (isAdmin: true)", () => {
    assert.equal(
      canModifyInventoryItem(item, { _id: "admin-1", email: "admin@example.com", isAdmin: true }),
      true
    );
  });
});
