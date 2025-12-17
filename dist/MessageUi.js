import { formatDistance } from "date-fns/formatDistance";
import { format } from "date-fns";
export class MessageUI {
    constructor(ul) {
        this.ul = ul;
    }
    clearli() {
        this.ul.innerHTML = "";
    }
    renderli(dataobj) {
        const when = formatDistance(dataobj.createdAt.toDate(), new Date(), { addSuffix: true });
        const htmllitag = `
            <li class="list-group-item">
                <span class="username">${dataobj.username}</span>
                <span class="message">${dataobj.message}</span>
                <div class="time">${when}</div>
            </li>
        `;
        this.ul.innerHTML += htmllitag;
    }
    userInfo(data) {
        var _a, _b, _c, _d;
        console.log(data);
        const uid = data.uid;
        const email = (_a = data.email) !== null && _a !== void 0 ? _a : "No Email";
        const fullname = (_b = data.displayName) !== null && _b !== void 0 ? _b : "Anonymous";
        const photourl = (_c = data.photoURL) !== null && _c !== void 0 ? _c : "https://static.thenounproject.com/65476-200.png";
        const createdtime = (_d = data.metadata.creationTime) !== null && _d !== void 0 ? _d : "Unknown";
        const formatteddate = createdtime !== 'Unknown' ? format(new Date(createdtime), "dd MMM yyyy") : createdtime;
        const html = `
            <li class="list-group-item"><img src="${photourl}" width="50" alt="Profile Picture" /></li>
            <li class="list-group-item">UID : ${uid}</li>
            <li class="list-group-item">Display Name : ${fullname}</li>
            <li class="list-group-item">Email : ${email}</li>
            <li class="list-group-item">Created At : ${formatteddate}</li>
        `;
        this.ul.innerHTML = html;
    }
}
