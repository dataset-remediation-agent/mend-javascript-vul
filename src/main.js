const express = require('express')

// CWE-22 - Path Traversal
const readFile = require("../src/cwe22/cwe22-1.js").readFile
const readFileBranching = require("../src/cwe22/cwe22-2.js").readFileBranching
const readFileConcat = require("../src/cwe22/cwe22-3.js").readFileConcat
const readFileSubstring = require("../src/cwe22/cwe22-4.js").readFileSubstring
const readFileCallChain = require("../src/cwe22/cwe22-5.js").readFileCallChain
const readFileInplaceConcat = require("../src/cwe22/cwe22-6.js").readFileInplaceConcat
const readFileTernary = require("../src/cwe22/cwe22-7.js").readFileTernary
const readFileClass = require("../src/cwe22/cwe22-8.js").readFileClass
const readFileClassState = require("../src/cwe22/cwe22-9.js").readFileClassState
const readFileClassStatic = require("../src/cwe22/cwe22-10.js").readFileClassStatic
const readFileClassStaticState = require("../src/cwe22/cwe22-11.js").readFileClassStaticState

// CWE-78: OS Command Injection:
import { commandController } from "./cwe78/cwe78-1.js";
import { commandControllerBranching } from "./cwe78/cwe78-2.js";
import { commandControllerConcat } from "./cwe78/cwe78-3.js";
import { commandControllerSubstring } from "./cwe78/cwe78-4.js";
import { commandControllerCallChain } from "./cwe78/cwe78-5.js";
import { commandControllerInplaceConcat } from "./cwe78/cwe78-6.js";
import { commandControllerTernary } from "./cwe78/cwe78-7.js";
import { commandControllerClass } from "./cwe78/cwe78-8.js";
import { commandControllerClassState } from "./cwe78/cwe78-9.js";
import { commandControllerClassStatic } from "./cwe78/cwe78-10.js";
import { commandControllerClassStaticState } from "./cwe78/cwe78-11.js";

// CWE-79 - XSS
const responseSendCode = require("../src/cwe79/cwe79-1.js").responseSendCode
const responseSendCodeBranching = require("../src/cwe79/cwe79-2.js").responseSendCodeBranching
const responseSendCodeConcat = require("../src/cwe79/cwe79-3.js").responseSendCodeConcat
const responseSendCodeSubstring = require("../src/cwe79/cwe79-4.js").responseSendCodeSubstring
const responseSendCodeCallChain = require("../src/cwe79/cwe79-5.js").responseSendCodeCallChain
const responseSendCodeInplaceConcat = require("../src/cwe79/cwe79-6.js").responseSendCodeInplaceConcat
const responseSendCodeTernary = require("../src/cwe79/cwe79-7.js").responseSendCodeTernary
const responseSendCodeClass = require("../src/cwe79/cwe79-8.js").responseSendCodeClass
const responseSendCodeClassState = require("../src/cwe79/cwe79-9.js").responseSendCodeClassState
const responseSendCodeClassStatic = require("../src/cwe79/cwe79-10.js").responseSendCodeClassStatic
const responseSendCodeClassStaticState = require("../src/cwe79/cwe79-11.js").responseSendCodeClassStaticState

// CWE-89 - SQL Injection
const pgPoolQuery = require("../src/cwe89/cwe89-1.js").pgPoolQuery
const pgPoolQueryBranching = require("../src/cwe89/cwe89-2.js").pgPoolQueryBranching
const pgPoolQueryConcat = require("../src/cwe89/cwe89-3.js").pgPoolQueryConcat
const pgPoolQuerySubstring = require("../src/cwe89/cwe89-4.js").pgPoolQuerySubstring
const pgPoolQueryCallChain = require("../src/cwe89/cwe89-5.js").pgPoolQueryCallChain
const pgPoolQueryInplaceConcat = require("../src/cwe89/cwe89-6.js").pgPoolQueryInplaceConcat
const pgPoolQueryTernary = require("../src/cwe89/cwe89-7.js").pgPoolQueryTernary
const pgPoolQueryClass = require("../src/cwe89/cwe89-8.js").pgPoolQueryClass
const pgPoolQueryClassState = require("../src/cwe89/cwe89-9.js").pgPoolQueryClassState
const pgPoolQueryClassStatic = require("../src/cwe89/cwe89-10.js").pgPoolQueryClassStatic
const pgPoolQueryClassStaticState = require("../src/cwe89/cwe89-11.js").pgPoolQueryClassStaticState

// CWE-90: LDAP Injection
import { ldapInjection } from "./cwe90/cwe90_1.js";
import { ldapInjectionBranching } from "./cwe90/cwe90_2.js";
import { ldapInjectionConcat } from "./cwe90/cwe90_3.js";
import { ldapInjectionSubstring } from "./cwe90/cwe90_4.js";
import { ldapInjectionCallChain } from "./cwe90/cwe90_5.js";
import { ldapInjectionInplaceConcat } from "./cwe90/cwe90_6.js";
import { ldapInjectionTernary } from "./cwe90/cwe90_7.js";
import { ldapInjectionClass } from "./cwe90/cwe90_8.js";
import { ldapInjectionClassState } from "./cwe90/cwe90_9.js";
import { ldapInjectionClassStatic } from "./cwe90/cwe90_10.js";
import { ldapInjectionClassStaticState } from "./cwe90/cwe90_11.js";

// CWE-117 - Log Injection
const consoleLog = require("../src/cwe117/cwe117-1.js").consoleLog
const consoleLogBranching = require("../src/cwe117/cwe117-2.js").consoleLogBranching
const consoleLogConcat = require("../src/cwe117/cwe117-3.js").consoleLogConcat
const consoleLogSubstring = require("../src/cwe117/cwe117-4.js").consoleLogSubstring
const consoleLogCallChain = require("../src/cwe117/cwe117-5.js").consoleLogCallChain
const consoleLogInplaceConcat = require("../src/cwe117/cwe117-6.js").consoleLogInplaceConcat
const consoleLogTernary = require("../src/cwe117/cwe117-7.js").consoleLogTernary
const consoleLogClass = require("../src/cwe117/cwe117-8.js").consoleLogClass
const consoleLogClassState = require("../src/cwe117/cwe117-9.js").consoleLogClassState
const consoleLogClassStatic = require("../src/cwe117/cwe117-10.js").consoleLogClassStatic
const consoleLogClassStaticState = require("../src/cwe117/cwe117-11.js").consoleLogClassStaticState

// CWE-502 - Deserialization of Untrusted Data
import { untrustedData } from "./cwe502/cwe502_1.js";
import { untrustedDataBranching } from "./cwe502/cwe502_2.js";
import { untrustedDataConcat } from "./cwe502/cwe502_3.js";
import { untrustedDataCallChain } from "./cwe502/cwe502_5.js";
import { untrustedDataSubstring } from "./cwe502/cwe502_4.js";
import { untrustedDataInplaceConcat } from "./cwe502/cwe502_6.js";
import { untrustedDataTernary } from "./cwe502/cwe502_7.js";
import { untrustedDataClass } from "./cwe502/cwe502_8.js";
import { untrustedDataClassState } from "./cwe502/cwe502_9.js";
import { untrustedDataClassStatic } from "./cwe502/cwe502_10.js";
import { untrustedDataClassStaticState } from "./cwe502/cwe502_11.js";

// CWE-601 - Open Redirect
const redirectToUrl = require("../src/cwe601/cwe601-1.js").redirectToUrl
const redirectToUrlBranching = require("../src/cwe601/cwe601-2.js").redirectToUrlBranching
const redirectToUrlConcat = require("../src/cwe601/cwe601-3.js").redirectToUrlConcat
const redirectToUrlSubstring = require("../src/cwe601/cwe601-4.js").redirectToUrlSubstring
const redirectToUrlCallChain = require("../src/cwe601/cwe601-5.js").redirectToUrlCallChain
const redirectToUrlInplaceConcat = require("../src/cwe601/cwe601-6.js").redirectToUrlInplaceConcat
const redirectToUrlTernary = require("../src/cwe601/cwe601-7.js").redirectToUrlTernary
const redirectToUrlClass = require("../src/cwe601/cwe601-8.js").redirectToUrlClass
const redirectToUrlClassState = require("../src/cwe601/cwe601-9.js").redirectToUrlClassState
const redirectToUrlClassStatic = require("../src/cwe601/cwe601-10.js").redirectToUrlClassStatic
const redirectToUrlClassStaticState = require("../src/cwe601/cwe601-11.js").redirectToUrlClassStaticState

// CWE-643: XPath Injection
import { xpathController } from "./cwe643/cwe643_1.js";
import { xpathControllerBranching } from "./cwe643/cwe643_2.js";
import { xpathControllerConcat } from "./cwe643/cwe643_3.js";
import { xpathControllerSubstring } from "./cwe643/cwe643_4.js";
import { xpathControllerCallChain } from "./cwe643/cwe643_5.js";
import { xpathControllerInplaceConcat } from "./cwe643/cwe643_6.js";
import { xpathControllerTernary } from "./cwe643/cwe643_7.js";
import { xpathControllerClass } from "./cwe643/cwe643_8.js";
import { xpathControllerClassState } from "./cwe643/cwe643_9.js";
import { xpathControllerClassStatic } from "./cwe643/cwe643_10.js";
import { xpathControllerClassStaticState } from "./cwe643/cwe643_11.js";

// CWE-918 - Server Side Request Forgery
import { serverRequest } from "./cwe918/cwe918_1.js";
import { serverRequestBranching } from "./cwe918/cwe918_2.js";
import { serverRequestConcat } from "./cwe918/cwe918_3.js";
import { serverRequestSubstring } from "./cwe918/cwe918_4.js";
import { serverRequestCallChain } from "./cwe918/cwe918_5.js";
import { serverRequestInplaceConcat } from "./cwe918/cwe918_6.js";
import { serverRequestTernary } from "./cwe918/cwe918_7.js";
import { serverRequestClass } from "./cwe918/cwe918_8.js";
import { serverRequestClassState } from "./cwe918/cwe918_9.js";
import { serverRequestClassStatic } from "./cwe918/cwe918_10.js";
import { serverRequestClassStaticState } from "./cwe918/cwe918_11.js";


const app = express();
const PORT = 4000;

app.use(express.json());

// CWE-22 - Path Traversal
app.get("readFile", readFile)
app.get("readFileBranching", readFileBranching)
app.get("readFileConcat", readFileConcat)
app.get("readFileSubstring", readFileSubstring)
app.get("readFileCallChain", readFileCallChain)
app.get("readFileInplaceConcat", readFileInplaceConcat)
app.get("readFileTernary", readFileTernary)
app.get("readFileClass", readFileClass)
app.get("readFileClassState", readFileClassState)
app.get("readFileClassStatic", readFileClassStatic)
app.get("readFileClassStaticState", readFileClassStaticState)

// CWE-78: OS Command Injection:
app.get("/commandController", commandController);
app.get("/commandControllerBranching", commandControllerBranching);
app.get("/commandControllerConcat", commandControllerConcat);
app.get("/commandControllerSubstring", commandControllerSubstring);
app.get("/commandControllerCallChain", commandControllerCallChain);
app.get("/commandControllerInplaceConcat", commandControllerInplaceConcat);
app.get("/commandControllerTernary", commandControllerTernary);
app.get("/commandControllerClass", commandControllerClass);
app.get("/commandControllerClassState", commandControllerClassState);
app.get("/commandControllerClassStatic", commandControllerClassStatic);
app.get(
  "/commandControllerClassStaticState",
  commandControllerClassStaticState
);

// CWE-79 - XSS
app.get("responseSendCode", responseSendCode)
app.get("responseSendCodeBranching", responseSendCodeBranching)
app.get("responseSendCodeConcat", responseSendCodeConcat)
app.get("responseSendCodeSubstring", responseSendCodeSubstring)
app.get("responseSendCodeCallChain", responseSendCodeCallChain)
app.get("responseSendCodeInplaceConcat", responseSendCodeInplaceConcat)
app.get("responseSendCodeTernary", responseSendCodeTernary)
app.get("responseSendCodeClass", responseSendCodeClass)
app.get("responseSendCodeClassState", responseSendCodeClassState)
app.get("responseSendCodeClassStatic", responseSendCodeClassStatic)
app.get("responseSendCodeClassStaticState", responseSendCodeClassStaticState)

// CWE-89 - SQL Injection
app.get("pgPoolQuery", pgPoolQuery)
app.get("pgPoolQueryBranching", pgPoolQueryBranching)
app.get("pgPoolQueryConcat", pgPoolQueryConcat)
app.get("pgPoolQuerySubstring", pgPoolQuerySubstring)
app.get("pgPoolQueryCallChain", pgPoolQueryCallChain)
app.get("pgPoolQueryInplaceConcat", pgPoolQueryInplaceConcat)
app.get("pgPoolQueryTernary", pgPoolQueryTernary)
app.get("pgPoolQueryClass", pgPoolQueryClass)
app.get("pgPoolQueryClassState", pgPoolQueryClassState)
app.get("pgPoolQueryClassStatic", pgPoolQueryClassStatic)
app.get("pgPoolQueryClassStaticState", pgPoolQueryClassStaticState)

// CWE-90: LDAP Injection
app.get("/ldapInjection", ldapInjection);
app.get("/ldapInjectionBranching", ldapInjectionBranching);
app.get("/ldapInjectionConcat", ldapInjectionConcat);
app.get("/ldapInjectionSubstring", ldapInjectionSubstring);
app.get("/ldapInjectionCallChain", ldapInjectionCallChain);
app.get("/ldapInjectionInplaceConcat", ldapInjectionInplaceConcat);
app.get("/ldapInjectionTernary", ldapInjectionTernary);
app.get("/ldapInjectionClass", ldapInjectionClass);
app.get("/ldapInjectionClassState", ldapInjectionClassState);
app.get("/ldapInjectionClassStatic", ldapInjectionClassStatic);
app.get("/ldapInjectionClassStaticState", ldapInjectionClassStaticState);

// CWE-117 - Log Injection
app.get("consoleLog", consoleLog)
app.get("consoleLogBranching", consoleLogBranching)
app.get("consoleLogConcat", consoleLogConcat)
app.get("consoleLogSubstring", consoleLogSubstring)
app.get("consoleLogCallChain", consoleLogCallChain)
app.get("consoleLogInplaceConcat", consoleLogInplaceConcat)
app.get("consoleLogTernary", consoleLogTernary)
app.get("consoleLogClass", consoleLogClass)
app.get("consoleLogClassState", consoleLogClassState)
app.get("consoleLogClassStatic", consoleLogClassStatic)
app.get("consoleLogClassStaticState", consoleLogClassStaticState)

// CWE-502 - Deserialization of Untrusted Data
app.get("/untrustedData", untrustedData);
app.get("/untrustedDataBranching", untrustedDataBranching);
app.get("/untrustedDataConcat", untrustedDataConcat);
app.get("/untrustedDataCallChain", untrustedDataCallChain);
app.get("/untrustedDataSubstring", untrustedDataSubstring);
app.get("/untrustedDataInplaceConcat", untrustedDataInplaceConcat);
app.get("/untrustedDataTernary", untrustedDataTernary);
app.get("/untrustedDataClass", untrustedDataClass);
app.get("/untrustedDataClassState", untrustedDataClassState);
app.get("/untrustedDataClassStatic", untrustedDataClassStatic);
app.get("/untrustedDataClassStateStatic", untrustedDataClassStaticState);

// CWE-601 - Open Redirect
app.get("redirectToUrl", redirectToUrl)
app.get("redirectToUrlBranching", redirectToUrlBranching)
app.get("redirectToUrlConcat", redirectToUrlConcat)
app.get("redirectToUrlSubstring", redirectToUrlSubstring)
app.get("redirectToUrlCallChain", redirectToUrlCallChain)
app.get("redirectToUrlInplaceConcat", redirectToUrlInplaceConcat)
app.get("redirectToUrlTernary", redirectToUrlTernary)
app.get("redirectToUrlClass", redirectToUrlClass)
app.get("redirectToUrlClassState", redirectToUrlClassState)
app.get("redirectToUrlClassStatic", redirectToUrlClassStatic)
app.get("redirectToUrlClassStaticState", redirectToUrlClassStaticState)

// CWE-643: XPath Injection
app.get("/xpathController", xpathController);
app.get("/xpathControllerBranching", xpathControllerBranching);
app.get("/xpathControllerSubstring", xpathControllerSubstring);
app.get("/xpathControllerConcat", xpathControllerConcat);
app.get("/xpathControllerCallChain", xpathControllerCallChain);
app.get("/xpathControllerInplaceConcat", xpathControllerInplaceConcat);
app.get("/xpathControllerTernary", xpathControllerTernary);
app.get("/xpathControllerClass", xpathControllerClass);
app.get("/xpathControllerClassState", xpathControllerClassState);
app.get("/xpathControllerClassStatic", xpathControllerClassStatic);
app.get("/xpathControllerClassStaticState", xpathControllerClassStaticState);

// CWE-918 - Server Side Request Forgery
app.get("/serverRequest", serverRequest);
app.get("/serverRequestBranching", serverRequestBranching);
app.get("/serverRequestConcat", serverRequestConcat);
app.get("/serverRequestSubstring", serverRequestSubstring);
app.get("/serverRequestCallChain", serverRequestCallChain);
app.get("/serverRequestInplaceConcat", serverRequestInplaceConcat);
app.get("/serverRequestTernary", serverRequestTernary);
app.get("/serverRequestClass", serverRequestClass);
app.get("/serverRequestClassState", serverRequestClassState);
app.get("/serverRequestClassStatic", serverRequestClassStatic);
app.get("/serverRequestClassStaticState", serverRequestClassStaticState);

app.listen(PORT, () => {
  console.log(`Started at http://localhost:${PORT}`);
});
