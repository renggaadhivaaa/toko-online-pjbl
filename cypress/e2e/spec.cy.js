describe('Skenario Checkout E2E', () => {
  it('Berhasil melakukan proses checkout', () => {
    // 1. Kunjungi website
    cy.visit('http://localhost:8000')

    // 2. Isi Quantity untuk produk pertama (Kemeja Flanel)
    // Kita menargetkan input pertama dalam tabel
    cy.get('input[type="number"]').first().clear().type('1')

    // 3. Isi Form Checkout
    cy.get('input[name="email"]').type('test@mail.com')
    cy.get('textarea[name="alamat"]').type('Jl. Madiun Raya No 1')

    // 4. Klik tombol Bayar Sekarang
    // Gunakan cy.contains karena tombol memiliki teks "Bayar Sekarang"
    cy.contains('Bayar Sekarang').click()

    // 5. Validasi: Pastikan ada notifikasi sukses atau redirect (sesuaikan)
    // Cek apakah halaman berubah atau muncul teks konfirmasi
    cy.contains('Transaksi Sukses!').should('be.visible')
  })
})