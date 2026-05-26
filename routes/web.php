<?php


use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
});

Route::get('/rawatinap', function () {
    return Inertia::render('RawatInap');
});

Route::get('/netbeans', function () {
    return Inertia::render('Netbeans');
});

Route::get('/sia', function () {
    return Inertia::render('Sia');
});

