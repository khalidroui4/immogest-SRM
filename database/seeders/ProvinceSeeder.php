<?php

namespace Database\Seeders;

use App\Models\Province;
use Illuminate\Database\Seeder;

class ProvinceSeeder extends Seeder
{
    public function run(): void
    {
        $provinces = [
            'Agadir Ida-Outanane',
            'Inezgane-Aït Melloul',
            'Chtouka-Aït Baha',
            'Taroudant',
            'Tiznit',
            'Tata',
        ];

        foreach ($provinces as $name) {
            Province::firstOrCreate(['nom_province' => $name]);
        }
    }
}
