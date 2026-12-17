/**
 * Determines whether an authenticated user is authorized to modify or delete
 * an inventory item. Enforced identically across all NODE_ENV environments.
 *
 * @param {object|null|undefined} item - Inventory document from MongoDB
 * @param {object|null|undefined} user - Authenticated user from req.user
 * @returns {boolean}
 */
function canModifyInventoryItem(item, user) {
  if (!item || !user) {
    return false;
  }

  if (user.isAdmin === true) {
    return true;
  }

  const userIdMatches =
    Boolean(item.userId) &&
    Boolean(user._id) &&
    item.userId.toString() === user._id.toString();

  const emailMatches =
    Boolean(item.contactEmail) &&
    Boolean(user.email) &&
    item.contactEmail === user.email;

  return userIdMatches || emailMatches;
}

module.exports = { canModifyInventoryItem };
