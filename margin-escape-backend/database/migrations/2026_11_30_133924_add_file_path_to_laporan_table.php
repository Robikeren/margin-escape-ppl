public function up(): void
{
    Schema::table('laporan', function (Blueprint $table) {
        $table->string('file_path')->nullable()->after('format');
    });
}

public function down(): void
{
    Schema::table('laporan', function (Blueprint $table) {
        $table->dropColumn('file_path');
    });
}