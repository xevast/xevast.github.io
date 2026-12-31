/* Xevast MFA helper (TOTP authenticator app) for Firebase Auth compat SDK 10.x.
   Needs: Firebase Authentication upgraded to Identity Platform + "TOTP MFA" enabled in the Firebase console.
   XVMfa.signIn(auth,email,pass,askCode)  -> signs in; if the account has MFA it calls askCode() for the 6-digit code.
   XVMfa.enroll(auth,ui)                  -> shows secret + otpauth link, asks code, enrols the authenticator.
   XVMfa.enrolled(user)                   -> true if the user already has an authenticator. */
(function(){
 var T=function(){return firebase.auth.TotpMultiFactorGenerator};
 function enrolled(u){try{return u.multiFactor.enrolledFactors.length>0}catch(e){return false}}
 async function signIn(auth,email,pass,askCode){
  try{return await auth.signInWithEmailAndPassword(email,pass)}
  catch(e){
   if(e&&e.code==='auth/multi-factor-auth-required'){
    var r=e.resolver,hint=r.hints.filter(function(h){return h.factorId==='totp'})[0];
    if(!hint)throw new Error('This account uses an unsupported second factor');
    var code=await askCode();
    return r.resolveSignIn(T().assertionForSignIn(hint.uid,String(code||'').trim()));
   }
   throw e;
  }
 }
 async function enroll(auth,ui){
  var u=auth.currentUser;if(!u)throw new Error('Sign in first');
  var session=await u.multiFactor.getSession(),secret=await T().generateSecret(session);
  var url=secret.generateQrCodeUrl(u.email||'admin','Xevast');
  var code=await ui({secret:secret.secretKey,url:url});
  await u.multiFactor.enroll(T().assertionForEnrollment(secret,String(code||'').trim()),'Authenticator');
  return true;
 }
 window.XVMfa={signIn:signIn,enroll:enroll,enrolled:enrolled};
})();
