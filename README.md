# Kiểm thử Vite trên GitHub Pages

Repo độc lập để kiểm tra Bootstrap được gộp vào CSS, JavaScript được tải dưới đúng thư mục con và GitHub Actions xuất bản thư mục `dist/`.

```bash
npm ci
npm test
npm run build -- --base /codeskill-pages-workflow-test/
```

Workflow chạy khi có PR hoặc thay đổi trên `main`. Chỉ workflow chạy từ `main` mới deploy.
