<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Fiche d'affectation - {{ $affectation->reference_affectation }}</title>
    <style>
        @page {
            margin: 18mm 18mm 18mm 18mm;
            size: A4 portrait;
        }
        body {
            font-family: 'DejaVu Sans', Arial, Helvetica, sans-serif;
            font-size: 11px;
            color: #111111;
            line-height: 1.4;
            margin: 0;
            padding: 0;
        }
        .header-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 22px;
        }
        .header-logo-cell {
            width: 110px;
            vertical-align: middle;
        }
        .header-org-cell {
            vertical-align: middle;
            padding-left: 12px;
        }
        .org-title {
            font-size: 12.5px;
            font-weight: bold;
            color: #111111;
            margin: 0 0 4px 0;
        }
        .org-subtitle {
            font-size: 12px;
            font-weight: bold;
            color: #111111;
            margin: 0;
        }
        .doc-title {
            text-align: center;
            font-size: 14px;
            font-weight: bold;
            color: #0F4C81;
            text-decoration: underline;
            margin: 14px 0 22px 0;
        }
        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 14px;
        }
        .info-table td {
            padding: 4px 0;
            font-size: 11.5px;
            vertical-align: top;
        }
        .info-label {
            width: 90px;
            font-weight: normal;
        }
        .info-colon {
            width: 16px;
            text-align: left;
        }
        .info-value {
            font-weight: bold;
        }
        .section-label {
            font-size: 11.5px;
            margin: 10px 0 8px 0;
        }
        .material-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 22px;
        }
        .material-table th {
            background-color: #D9D9D9;
            border: 1px solid #808080;
            padding: 8px 6px;
            font-size: 11px;
            font-weight: bold;
            text-align: center;
            vertical-align: middle;
        }
        .material-table td {
            border: 1px solid #808080;
            padding: 10px 6px;
            font-size: 10.5px;
            text-align: center;
            vertical-align: middle;
            min-height: 36px;
        }
        .material-table tbody tr {
            page-break-inside: avoid;
        }
        /* Conditions */
        .conditions-title {
            font-size: 11.5px;
            font-weight: bold;
            margin: 16px 0 10px 0;
        }
        .conditions-list {
            margin: 0 0 24px 22px;
            padding: 0;
            list-style-type: disc;
        }
        .conditions-list li {
            font-size: 11px;
            margin-bottom: 5px;
            line-height: 1.45;
        }
        .signatures-table {
            width: 100%;
            border-collapse: collapse;
            page-break-inside: avoid;
        }
        .signatures-table th {
            border: 1px solid #404040;
            padding: 6px 8px;
            font-size: 11px;
            font-weight: bold;
            text-align: left;
            width: 33.33%;
        }
        .signatures-table td {
            border: 1px solid #404040;
            padding: 8px;
            font-size: 10.5px;
            vertical-align: top;
            height: 110px;
        }
        .sig-row {
            margin-bottom: 24px;
        }
        .sig-space {
            height: 34px;
            margin-top: 4px;
        }
        .sig-validated {
            font-size: 9.5px;
            font-style: italic;
            color: #0F4C81;
            margin-top: 6px;
        }
    </style>
</head>
<body>
    {{-- Header: Logo + Direction/Service --}}
    <table class="header-table">
        <tr>
            <td class="header-logo-cell">
                <img src="{{ public_path('logo.png') }}" alt="SRM Souss-Massa" style="max-width: 95px; max-height: 70px; object-fit: contain;" />
            </td>
            <td class="header-org-cell">
                <p class="org-title">Direction SI et transformation digitale</p>
                <p class="org-subtitle">Service Infrastructure et supervision SI</p>
            </td>
        </tr>
    </table>

    {{-- Official Document Title --}}
    <div class="doc-title">
        Fiche d'affectation de matériel informatique
    </div>

    {{-- Employee & Assignment Details --}}
    <table class="info-table">
        <tr>
            <td class="info-label">Date</td>
            <td class="info-colon">:</td>
            <td class="info-value">{{ $affectation->date_affectation ? $affectation->date_affectation->format('d/m/Y') : '' }}</td>
        </tr>
        <tr>
            <td class="info-label">Nom</td>
            <td class="info-colon">:</td>
            <td class="info-value">{{ $affectation->employee?->nom ?? '' }}</td>
        </tr>
        <tr>
            <td class="info-label">Prénom</td>
            <td class="info-colon">:</td>
            <td class="info-value">{{ $affectation->employee?->prenom ?? '' }}</td>
        </tr>
        <tr>
            <td class="info-label">Mle</td>
            <td class="info-colon">:</td>
            <td class="info-value">{{ $affectation->employee?->matricule ?? '' }}</td>
        </tr>
        <tr>
            <td class="info-label">Service</td>
            <td class="info-colon">:</td>
            <td class="info-value">{{ $affectation->employee?->service?->nom_service ?? $affectation->employee?->direction?->nom_direction ?? '' }}</td>
        </tr>
    </table>

    <div class="section-label">Matériel concerné :</div>

    {{-- Material Information Table --}}
    <table class="material-table">
        <thead>
            <tr>
                <th style="width: 24%;">Désignation</th>
                <th style="width: 16%;">Marque</th>
                <th style="width: 18%;">Modèle</th>
                <th style="width: 20%;">S/N</th>
                <th style="width: 22%;">N°<br>INVENTAIRE</th>
            </tr>
        </thead>
        <tbody>
            @forelse($affectation->details as $detail)
                @php
                    $asset = $detail->immobilisation;
                    $materiel = $asset?->materiel;
                @endphp
                <tr>
                    <td>{{ $materiel?->designation ?? '—' }}</td>
                    <td>{{ $materiel?->marque?->nom_marque ?? '—' }}</td>
                    <td>{{ $materiel?->modele?->nom_modele ?? '—' }}</td>
                    <td>{{ $asset?->numero_serie ?: '—' }}</td>
                    <td><strong>{{ $asset?->numero_inventaire ?? '—' }}</strong></td>
                </tr>
            @empty
                <tr>
                    <td colspan="5" style="height: 55px; color: #666;">Aucun matériel associé</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    {{-- Conditions d'utilisation et engagements --}}
    <div class="conditions-title">Conditions d'utilisation et engagements :</div>
    <ul class="conditions-list">
        <li>Le bénéficiaire s'engage à utiliser ce matériel exclusivement dans le cadre de ses missions professionnelles.</li>
        <li>Il doit assurer la bonne conservation et l'entretien du matériel.</li>
        <li>Tout problème technique ou panne doit être signalé à la DSITD.</li>
        <li>En cas de départ ou de changement de poste, le matériel devra être restitué à la DSITD.</li>
    </ul>

    {{-- Three Signature Sections --}}
    @php
        $beneficiaireName = $affectation->employee ? trim($affectation->employee->nom . ' ' . $affectation->employee->prenom) : '';
        $valHierarchique = $affectation->validations->firstWhere('type_validation', 'hierarchique');
        $valRepartition = $affectation->validations->firstWhere('type_validation', 'repartition');
        $valBeneficiaire = $affectation->validations->firstWhere('type_validation', 'beneficiaire');
    @endphp

    <table class="signatures-table">
        <thead>
            <tr>
                <th>Bénéficiaire</th>
                <th>Affectateur</th>
                <th>Responsable hiérarchique</th>
                <th>Responsable répartition</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                {{-- Bénéficiaire --}}
                <td>
                    <div class="sig-row">Nom et prénom : <strong>{{ $beneficiaireName }}</strong></div>
                    <div class="sig-space">
                        Signature :
                        @if($valBeneficiaire && $valBeneficiaire->statut === 'valide')
                            <div class="sig-validated">[Validé électroniquement]</div>
                        @endif
                    </div>
                    <div>Date : {{ $valBeneficiaire?->date_validation?->format('d/m/Y') ?? '' }}</div>
                </td>

                {{-- Affectateur --}}
                <td>
                    <div class="sig-row">Nom et prénom : <strong>{{ $affectation->affectateur ?? '' }}</strong></div>
                    <div class="sig-space">Signature :</div>
                    <div>Date : {{ $affectation->date_affectation?->format('d/m/Y') ?? '' }}</div>
                </td>

                {{-- Responsable hiérarchique --}}
                <td>
                    <div class="sig-row">Nom et prénom : <strong>{{ $valHierarchique?->validateur?->name ?? $affectation->responsable_hierarchique ?? '' }}</strong></div>
                    <div class="sig-space">
                        Signature :
                        @if($valHierarchique && $valHierarchique->statut === 'valide')
                            <div class="sig-validated">[Validé électroniquement]</div>
                        @endif
                    </div>
                    <div>Date : {{ $valHierarchique?->date_validation?->format('d/m/Y') ?? '' }}</div>
                </td>

                {{-- Responsable répartition --}}
                <td>
                    <div class="sig-row">Nom et prénom : <strong>{{ $valRepartition?->validateur?->name ?? $affectation->responsable_repartition ?? '' }}</strong></div>
                    <div class="sig-space">
                        Signature :
                        @if($valRepartition && $valRepartition->statut === 'valide')
                            <div class="sig-validated">[Validé électroniquement]</div>
                        @endif
                    </div>
                    <div>Date : {{ $valRepartition?->date_validation?->format('d/m/Y') ?? '' }}</div>
                </td>
            </tr>
        </tbody>
    </table>
</body>
</html>
