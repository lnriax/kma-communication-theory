# Cơ sở Lý thuyết Truyền tin (`co-so-ly-thuyet-truyen-tin`)

KMA · Giáo trình 4 Chương, Hệ thống Công thức, Giải bài & Thi thử

## Chạy cục bộ (Local Preview)
Trình duyệt hiện đại yêu cầu HTTP origin để nạp ES Modules (`type="module"`) và `course.manifest.json`.

```bash
# Cách 1: Python có sẵn
python -m http.server 8080

# Cách 2: Node serve
npx --yes serve .
```
Sau đó mở `http://127.0.0.1:8080/`.

## Đưa lên GitHub Pages độc lập
1. Khởi tạo Git và đẩy thư mục này lên repository riêng:
   ```bash
   git init
   git add .
   git commit -m "chore: initial standalone export for co-so-ly-thuyet-truyen-tin"
   ```
2. Trong **Settings → Pages** của GitHub repository: chọn nhánh chính (`main`) với thư mục gốc `/` hoặc `/docs` (đã đính kèm sẵn tệp `.nojekyll`).
3. Mọi đường dẫn JS/CSS/JSON đều dùng đường dẫn tương đối (`./`), tương thích trực tiếp với subpath `https://<user>.github.io/<repo>/`.

## Lưu ý Dữ liệu & Bản quyền Nguồn học thuật
- Repository này chỉ chứa ứng dụng web tĩnh đã kiểm định và ngân hàng câu hỏi đã qua đóng gói, **không chứa** thư mục tài liệu gốc hay đáp án nội bộ chưa công bố.
- Các tài liệu học tập gốc (nếu được trích dẫn nguồn trong phần kiểm định) thuộc quyền sở hữu của tác giả/cơ sở đào tạo ban hành; kho xuất bản này **không** tuyên bố cấp phép phân phối lại các tài liệu nguồn đó.
- Dữ liệu tiến độ học tập, ghi chú và kết quả thi của người học lưu hoàn toàn cục bộ trên trình duyệt tại namespace `edu:course:co-so-ly-thuyet-truyen-tin:v2`.
