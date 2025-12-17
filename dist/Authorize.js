var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { auth, provider } from "./firebaseConfig";
import { createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, onAuthStateChanged, signInWithPopup } from "firebase/auth";
export class Authorize {
    constructor() {
        this.defaultprofileimg = "https://static.thenounproject.com/png/65476-200.png";
    }
    redirectTo(page) {
        const base = window.location.pathname.replace(/\/[^/]*$/, '/');
        window.location.href = base + page;
    }
    registerUser(fullname, email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const userCredential = yield createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                yield updateProfile(user, {
                    displayName: fullname,
                    photoURL: this.defaultprofileimg
                });
                this.setLocalName(user);
                this.redirectTo("index.html");
            }
            catch (error) {
                console.error("Error registering users : ", error);
                window.alert(error.message);
            }
        });
    }
    loginUser(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const userCredential = yield signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                this.setLocalName(user);
                this.redirectTo("index.html");
            }
            catch (error) {
                console.error("Error logging in : ", error);
                const message = error instanceof Error ? error.message : "Unknown error";
                window.alert(message);
            }
        });
    }
    logoutUser() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield signOut(auth);
                this.unsetLocalName();
                this.redirectTo("signin.html");
            }
            catch (error) {
                console.error("Error logging out : ", error);
                const message = error instanceof Error ? error.message : "Unknown error";
                window.alert(message);
            }
        });
    }
    resetPassword(email, msgElement) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield sendPasswordResetEmail(auth, email);
                msgElement.textContent = "Password reset email send. Please check your inbox.";
                msgElement.style.color = "green";
                msgElement.style.fontSize = "11px";
            }
            catch (error) {
                console.error("Error sending password reset email = ", error);
                const message = error instanceof Error ? error.message : "Unknown error";
                window.alert(message);
                msgElement.textContent = `Error : ${message}`;
                msgElement.style.color = "red";
                msgElement.style.fontSize = "11px";
            }
        });
    }
    googleLogin() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield signInWithPopup(auth, provider);
                this.setLocalName(result.user);
                this.redirectTo("index.html");
            }
            catch (error) {
                console.error("Error with Google sign-in = ", error);
                const message = error instanceof Error ? error.message : "Unknown error";
                window.alert(message);
            }
        });
    }
    isLoggedIn() {
        onAuthStateChanged(auth, (user) => {
            if (!user) {
                this.redirectTo("signin.html");
            }
        });
    }
    getUser(callback) {
        onAuthStateChanged(auth, (user) => {
            if (user)
                callback(user);
        });
    }
    setLocalName(userdata) {
        localStorage.setItem("username", userdata.displayName || "Guest");
    }
    unsetLocalName() {
        localStorage.removeItem("username");
    }
}
