<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('home_page_views', function (Blueprint $table) {
            $table->id();
            $table->uuid('event_id')->unique();
            $table->char('visitor_key', 64);
            $table->string('path', 512)->collation('utf8mb4_bin');
            $table->dateTime('viewed_at')->index();
            $table->index(['visitor_key', 'viewed_at']);
            $table->comment('One public home page view. The super-admin Overview groups views by anonymous browser and starts a new visit after 30 minutes between views.');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('home_page_views');
    }
};
