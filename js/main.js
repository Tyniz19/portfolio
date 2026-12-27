"use strict";

/* ==========================================================
   PORTFOLIO — main.js
   Mỗi chức năng là MỘT hàm riêng, tất cả được gọi ở cuối file.
   Cấu trúc file: 1. Dữ liệu  2. Hàm tiện ích  3. Các chức năng  4. Khởi chạy
   ========================================================== */


/* ---------- 1. DỮ LIỆU ---------- */
const KHOA_GIAO_DIEN = "giao-dien";   // khóa lưu giao diện trong localStorage

// Chi tiết từng dự án. Khóa (p1, p2, p3) phải trùng data-mo của nút "Xem chi tiết".
const DU_AN = {
  p1: {
    ten: "Website portfolio cá nhân", nhom: "Website", anh: "assets/project-1.jpg",
    vaiTro: "Cá nhân, sản phẩm của học phần Thiết kế web", congNghe: "HTML5, CSS3, JavaScript (không dùng framework)",
    baiToan: "Cần một trang web giới thiệu bản thân, kỹ năng và các dự án đã làm, xem được tốt trên cả điện thoại lẫn máy tính.",
    chucNang: [
      "Trang cuộn một cột gồm 8 khu vực: đầu trang, mở đầu, giới thiệu, kỹ năng, dự án, hành trình, liên hệ, chân trang",
      "Bố cục responsive ở 390, 768 và 1280px, menu thu gọn trên điện thoại",
      "Giao diện sáng/tối, nhớ lựa chọn của người dùng bằng localStorage",
      "Lọc dự án theo nhóm và xem chi tiết từng dự án trong hộp thoại",
      "Biểu mẫu liên hệ kiểm tra dữ liệu bằng JavaScript",
      "Nút về đầu trang và hiệu ứng chuyển động nhẹ (tự tắt nếu hệ điều hành bật giảm chuyển động)"
    ],
    dongGop: "Dựng trang theo từng bước có hướng dẫn: tự gõ và chỉnh sửa mã HTML, CSS, JavaScript, điền nội dung cá nhân, chọn màu sắc, xử lý ảnh và kiểm thử trên 3 độ rộng màn hình.",
    khoKhan: "Gặp lỗi đường dẫn ảnh (404) do sai tên thư mục, và lỗi menu điện thoại mở rồi đóng ngay vì gọi hàm khởi tạo hai lần. Xử lý bằng cách đọc thông báo lỗi trong Console của DevTools, sửa lại đường dẫn và chỉ gọi mỗi hàm một lần.",
    ketQua: "Trang chạy đủ các chức năng yêu cầu và hiển thị đúng ở 390, 768, 1280px khi kiểm tra bằng DevTools. Chưa kiểm thử bằng trình đọc màn hình.",
    lienKet: [
      { ten: "Mã nguồn", url: "https://github.com/Tyniz19/portfolio" },
      { ten: "Bản demo", url: "https://tyniz19.github.io/portfolio/" }
    ]
  },
  p2: {
    ten: "Tìm số hoàn hảo (Bài tập JavaScript BT1 – Bài 1)", nhom: "Application", anh: "assets/project-2.svg",
    vaiTro: "Cá nhân, bài tập học phần JavaScript", congNghe: "HTML5, JavaScript",
    baiToan: "Cho số nguyên n, tìm các số hoàn hảo (số bằng tổng các ước nhỏ hơn nó) từ 1 đến n.",
    chucNang: ["Nhập n và kiểm tra dữ liệu hợp lệ", "Hiển thị danh sách số hoàn hảo trong ô kết quả",
              "Ba phiên bản: nhập bằng prompt (1a), giao diện nút bấm (1b), tách hàm (1c)"],
    dongGop: "Viết phần xử lý, kiểm tra đầu vào và tách mã thành các hàm nhỏ.",
    khoKhan: "Thuật toán duyệt từng ước nên chạy chậm khi n lớn. Có thể cải tiến bằng cách chỉ duyệt đến căn bậc hai của n (chưa thực hiện).",
    ketQua: "Cho kết quả đúng (6, 28, 496, 8128 với n = 10000). Là bài tập cơ bản, giao diện chưa trang trí.",
    lienKet: [{ ten: "Mã nguồn", url: "https://github.com/Tyniz19/bt1-javascript.git" }]
  },
  p3: {
    ten: "Đếm ký tự và kiểm tra mật khẩu (BT1 – Bài 2, 3)", nhom: "Application", anh: "assets/project-3.svg",
    vaiTro: "Cá nhân, bài tập học phần JavaScript", congNghe: "HTML5, JavaScript",
    baiToan: "Phân loại ký tự của một chuỗi và kiểm tra mật khẩu có ít nhất 8 ký tự, gồm chữ hoa, chữ thường, chữ số.",
    chucNang: ["Đếm chữ thường, chữ hoa, chữ số, khoảng trắng", "Kiểm tra mật khẩu và báo hợp lệ hay không"],
    dongGop: "Viết phần xử lý chuỗi và tách thành các hàm demKyTu, kiemTraMatKhau.",
    khoKhan: "Chỉ nhận chữ cái a–z không dấu nên chữ tiếng Việt có dấu (ế, ệ...) không được đếm. Có thể xử lý bằng biểu thức chính quy hoặc Unicode (chưa thực hiện).",
    ketQua: "Chạy đúng với chuỗi không dấu. Là bài tập cơ bản, cần cải tiến để hỗ trợ tiếng Việt có dấu.",
    lienKet: [{ ten: "Mã nguồn", url: "https://github.com/Tyniz19/bt1-javascript.git" }]
  },
};

// Luật kiểm tra form. Khóa (hoTen, email...) trùng thuộc tính name của ô nhập.
const LUAT_FORM = {
  hoTen:   { ten: "Họ tên",   toiThieu: 2 },
  email:   { ten: "Email" },
  chuDe:   { ten: "Chủ đề",   toiThieu: 5 },
  noiDung: { ten: "Nội dung", toiThieu: 20 }
};
const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;   // dạng cơ bản: ten@mien.com


/* ---------- 2. HÀM TIỆN ÍCH ---------- */
// Tạo một thẻ HTML: taoPhanTu("p", "ten-lop", "chữ bên trong")
function taoPhanTu(the, tenLop, chu) {
  const phanTu = document.createElement(the);
  if (tenLop) phanTu.className = tenLop;
  if (chu) phanTu.textContent = chu;   // textContent coi mọi thứ là chữ thuần, an toàn hơn innerHTML
  return phanTu;
}


/* ---------- 3. CÁC CHỨC NĂNG ---------- */

/* 3.1 Giao diện sáng/tối, nhớ lựa chọn bằng localStorage */
function datGiaoDien(giaoDien) {
  document.documentElement.setAttribute("data-giao-dien", giaoDien);
  document.getElementById("nut-doi-giao-dien").setAttribute("aria-label",
    giaoDien === "toi" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
}

function khoiTaoGiaoDien() {
  datGiaoDien(document.documentElement.getAttribute("data-giao-dien"));   // đồng bộ nhãn nút lúc đầu

  document.getElementById("nut-doi-giao-dien").addEventListener("click", function () {
    const hienTai = document.documentElement.getAttribute("data-giao-dien");
    const moi = hienTai === "toi" ? "sang" : "toi";
    datGiaoDien(moi);
    try { localStorage.setItem(KHOA_GIAO_DIEN, moi); } catch (loi) { /* bị chặn thì bỏ qua */ }
  });
}

/* 3.2 Menu thu gọn trên điện thoại */
function khoiTaoMenu() {
  const menu = document.getElementById("menu-chinh");
  const nut = document.getElementById("nut-menu");

  function datMo(mo) {
    menu.classList.toggle("dang-mo", mo);
    nut.setAttribute("aria-expanded", String(mo));
    nut.setAttribute("aria-label", mo ? "Đóng menu" : "Mở menu");
  }

  nut.addEventListener("click", function () { datMo(!menu.classList.contains("dang-mo")); });

  // Một trình lắng nghe cho cả menu: bấm vào bất kỳ liên kết nào thì đóng menu
  menu.addEventListener("click", function (suKien) {
    if (suKien.target.closest("a")) datMo(false);
  });

  document.addEventListener("keydown", function (suKien) {
    if (suKien.key === "Escape" && menu.classList.contains("dang-mo")) {
      datMo(false);
      nut.focus();
    }
  });

  // Kéo rộng cửa sổ lên máy tính thì đóng menu
  matchMedia("(min-width: 961px)").addEventListener("change", function (e) {
    if (e.matches) datMo(false);
  });
}

/* 3.3 Lọc dự án theo nhóm */
function khoiTaoLocDuAn() {
  const cacNut = document.querySelectorAll(".nut-loc");
  const cacThe = document.querySelectorAll(".the-du-an");

  cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
      const nhom = nut.dataset.loc;   // đọc data-loc trong HTML

      // Ẩn thẻ không thuộc nhóm đang chọn (trừ khi chọn "tat-ca")
      cacThe.forEach(function (the) {
        the.hidden = nhom !== "tat-ca" && the.dataset.nhom !== nhom;
      });

      // Chỉ nút vừa bấm có trạng thái "đang chọn"
      cacNut.forEach(function (n) {
        n.classList.toggle("dang-chon", n === nut);
        n.setAttribute("aria-pressed", String(n === nut));
      });
    });
  });
}

/* 3.4 Hộp thoại chi tiết dự án (một hộp dùng chung cho mọi dự án) */
function khoiTaoHopThoai() {
  const hop = document.getElementById("hop-thoai-du-an");
  const anh = document.getElementById("anh-hop-thoai");
  const noiDung = document.getElementById("noi-dung-hop-thoai");
  let nutDaMo = null;   // nút đã mở hộp thoại, để trả focus về khi đóng

  // Thêm một mục (tiêu đề + đoạn chữ hoặc danh sách) vào hộp thoại
  function themMuc(tieuDe, giaTri) {
    noiDung.appendChild(taoPhanTu("h3", "", tieuDe));
    if (Array.isArray(giaTri)) {
      const ul = taoPhanTu("ul");
      giaTri.forEach(function (muc) { ul.appendChild(taoPhanTu("li", "", muc)); });
      noiDung.appendChild(ul);
    } else {
      noiDung.appendChild(taoPhanTu("p", "", giaTri));
    }
  }

  // Đổ dữ liệu của một dự án vào hộp thoại
  function veDuAn(da) {
    noiDung.textContent = "";   // xóa nội dung của dự án trước
    anh.src = da.anh;
    anh.alt = "Ảnh minh họa dự án " + da.ten;

    noiDung.appendChild(taoPhanTu("span", "nhan-nhom", da.nhom));
    const tieuDe = taoPhanTu("h2", "", da.ten);
    tieuDe.id = "tieu-de-hop-thoai";   // để aria-labelledby của hộp thoại trỏ tới
    noiDung.appendChild(tieuDe);
    noiDung.appendChild(taoPhanTu("p", "", "Công nghệ: " + da.congNghe + " · Vai trò: " + da.vaiTro));

    themMuc("Bài toán cần giải quyết", da.baiToan);
    themMuc("Các chức năng chính", da.chucNang);
    themMuc("Đóng góp cá nhân", da.dongGop);
    themMuc("Khó khăn và cách xử lý", da.khoKhan);
    themMuc("Kết quả và bài học", da.ketQua);

    const lienKet = taoPhanTu("div", "hop-thoai-lien-ket");
    da.lienKet.forEach(function (lk) {
      const a = taoPhanTu("a", "nut nut-chinh nut-nho", lk.ten);
      a.href = lk.url;
      a.target = "_blank";
      a.rel = "noopener";
      lienKet.appendChild(a);
    });
    noiDung.appendChild(lienKet);
  }

  // Bấm "Xem chi tiết": lấy khóa từ data-mo (ví dụ "p2"), tra trong DU_AN
  document.querySelectorAll("[data-mo]").forEach(function (nut) {
    nut.addEventListener("click", function () {
      veDuAn(DU_AN[nut.dataset.mo]);
      nutDaMo = nut;
      hop.scrollTop = 0;
      hop.showModal();   // mở dạng modal: có nền tối, Escape tự đóng
      document.body.classList.add("dang-mo-hop-thoai");
    });
  });

  document.getElementById("nut-dong-hop-thoai").addEventListener("click", function () { hop.close(); });

  // Bấm vào lớp nền tối (chính là thẻ dialog) thì đóng
  hop.addEventListener("click", function (suKien) {
    if (suKien.target === hop) hop.close();
  });

  // Sự kiện "close" chạy dù đóng bằng nút X, phím Escape hay bấm nền -> dọn dẹp ở một chỗ
  hop.addEventListener("close", function () {
    document.body.classList.remove("dang-mo-hop-thoai");
    if (nutDaMo) nutDaMo.focus();
  });
}

/* 3.5 Kiểm tra biểu mẫu liên hệ */

// Trả về câu báo lỗi của một ô nhập, hoặc "" nếu hợp lệ
function layLoi(o) {
  const luat = LUAT_FORM[o.name];
  const giaTri = o.value.trim();   // trim() cắt khoảng trắng 2 đầu -> chuỗi toàn dấu cách thành ""

  if (giaTri === "") return "Vui lòng nhập " + luat.ten.toLowerCase() + " (không chỉ chứa khoảng trắng).";
  if (luat.toiThieu && giaTri.length < luat.toiThieu) {
    return luat.ten + " cần có ít nhất " + luat.toiThieu + " ký tự (hiện có " + giaTri.length + ").";
  }
  if (o.name === "email" && !MAU_EMAIL.test(giaTri)) return "Email chưa đúng định dạng, ví dụ: ten@example.com.";
  return "";
}

// Kiểm tra một ô, hiện lỗi ngay dưới ô đó. Trả về true nếu hợp lệ.
function kiemTraO(o) {
  const loi = layLoi(o);
  o.closest(".o-nhap").classList.toggle("co-loi", loi !== "");        // viền đỏ
  document.getElementById(o.id + "-loi").textContent = loi;            // ví dụ ho-ten -> ho-ten-loi
  o.setAttribute("aria-invalid", String(loi !== ""));
  return loi === "";
}

function khoiTaoForm() {
  const form = document.getElementById("form-lien-he");
  const thongBao = document.getElementById("thong-bao-form");
  const cacO = Array.from(form.querySelectorAll("input, textarea"));

  cacO.forEach(function (o) {
    o.addEventListener("blur", function () { kiemTraO(o); });   // kiểm tra khi rời ô
    o.addEventListener("input", function () {                   // ô đang báo lỗi thì kiểm tra lại ngay lúc gõ
      thongBao.textContent = "";
      if (o.getAttribute("aria-invalid") === "true") kiemTraO(o);
    });
  });

  form.addEventListener("submit", function (suKien) {
    suKien.preventDefault();   // chặn tải lại trang
    thongBao.textContent = "";

    const ketQua = cacO.map(kiemTraO);   // kiểm tra cả 4 ô để hiện đủ mọi lỗi
    const oSai = cacO.find(function (_, i) { return !ketQua[i]; });

    if (oSai) { oSai.focus(); return; }   // còn lỗi: đưa con trỏ về ô sai đầu tiên, không báo thành công

    thongBao.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
    form.reset();
  });
}

/* 3.6 Nút về đầu trang (cả nút ở chân trang và nút nổi) */
function khoiTaoNutVeDau() {
  const nutNoi = document.getElementById("nut-noi");

  document.querySelectorAll(".nut-ve-dau").forEach(function (nut) {
    nut.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  });

  function capNhatHienThi() { nutNoi.hidden = window.scrollY < 500; }   // cuộn quá 500px mới hiện nút nổi
  window.addEventListener("scroll", capNhatHienThi, { passive: true });
  capNhatHienThi();
}

/* 3.7 Năm hiện tại ở chân trang */
function datNamHienTai() {
  document.getElementById("nam").textContent = new Date().getFullYear();
}


/* ---------- 4. KHỞI CHẠY (luôn ở cuối file, chỉ một khối duy nhất) ---------- */
document.addEventListener("DOMContentLoaded", function () {
  khoiTaoGiaoDien();
  khoiTaoMenu();
  khoiTaoLocDuAn();
  khoiTaoHopThoai();
  khoiTaoForm();
  khoiTaoNutVeDau();
  datNamHienTai();
});