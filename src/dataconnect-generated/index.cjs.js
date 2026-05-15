const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs, makeMemoryCacheProvider } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'aurora-ai',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;
const dataConnectSettings = {
  cacheSettings: {
    cacheProvider: makeMemoryCacheProvider()
  }
};
exports.dataConnectSettings = dataConnectSettings;

const getIdeaByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetIdeaById', inputVars);
}
getIdeaByIdRef.operationName = 'GetIdeaById';
exports.getIdeaByIdRef = getIdeaByIdRef;

exports.getIdeaById = function getIdeaById(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getIdeaByIdRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const createIdeaRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateIdea', inputVars);
}
createIdeaRef.operationName = 'CreateIdea';
exports.createIdeaRef = createIdeaRef;

exports.createIdea = function createIdea(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createIdeaRef(dcInstance, inputVars));
}
;

const listPublicIdeasRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPublicIdeas');
}
listPublicIdeasRef.operationName = 'ListPublicIdeas';
exports.listPublicIdeasRef = listPublicIdeasRef;

exports.listPublicIdeas = function listPublicIdeas(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listPublicIdeasRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const addCommentToIdeaRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddCommentToIdea', inputVars);
}
addCommentToIdeaRef.operationName = 'AddCommentToIdea';
exports.addCommentToIdeaRef = addCommentToIdeaRef;

exports.addCommentToIdea = function addCommentToIdea(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(addCommentToIdeaRef(dcInstance, inputVars));
}
;
