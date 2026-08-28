import fitz, os
pdf='attached_assets/PlataPay_Outlet_Revenue_Growth_Strategies_1787938981115.pdf'
out='.agents/outputs/platapay_pdf_pages'
os.makedirs(out, exist_ok=True)
doc=fitz.open(pdf)
print(f'pages={doc.page_count}')
for i,page in enumerate(doc):
    pix=page.get_pixmap(matrix=fitz.Matrix(2,2), alpha=False)
    path=f'{out}/page-{i+1:02d}.png'
    pix.save(path)
    print(f'{path}\t{page.rect.width}x{page.rect.height}\ttext_chars={len(page.get_text())}')
