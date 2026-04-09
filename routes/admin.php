<?php

use App\Http\Controllers\Admin\ModuleController;
use App\Http\Controllers\Admin\PermissionController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    // Users management
    Route::middleware('permission:users.read')->group(function () {
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::get('/users/create', [UserController::class, 'create'])->name('users.create')
            ->middleware('permission:users.create');
        Route::post('/users', [UserController::class, 'store'])->name('users.store')
            ->middleware('permission:users.create');
        Route::get('/users/{user}', [UserController::class, 'show'])->name('users.show');
        Route::get('/users/{user}/edit', [UserController::class, 'edit'])->name('users.edit')
            ->middleware('permission:users.update');
        Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update')
            ->middleware('permission:users.update');
        Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy')
            ->middleware('permission:users.delete');
    });

    // Roles management
    Route::middleware('permission:roles.read')->group(function () {
        Route::get('/roles', [RoleController::class, 'index'])->name('roles.index');
        Route::get('/roles/create', [RoleController::class, 'create'])->name('roles.create')
            ->middleware('permission:roles.create');
        Route::post('/roles', [RoleController::class, 'store'])->name('roles.store')
            ->middleware('permission:roles.create');
        Route::get('/roles/{role}', [RoleController::class, 'show'])->name('roles.show');
        Route::get('/roles/{role}/edit', [RoleController::class, 'edit'])->name('roles.edit')
            ->middleware('permission:roles.update');
        Route::put('/roles/{role}', [RoleController::class, 'update'])->name('roles.update')
            ->middleware('permission:roles.update');
        Route::delete('/roles/{role}', [RoleController::class, 'destroy'])->name('roles.destroy')
            ->middleware('permission:roles.delete');
    });

    // Permissions management
    Route::middleware('permission:permissions.read')->group(function () {
        Route::get('/permissions', [PermissionController::class, 'index'])->name('permissions.index');
        Route::get('/permissions/create', [PermissionController::class, 'create'])->name('permissions.create')
            ->middleware('permission:permissions.create');
        Route::post('/permissions', [PermissionController::class, 'store'])->name('permissions.store')
            ->middleware('permission:permissions.create');
        Route::get('/permissions/{permission}', [PermissionController::class, 'show'])->name('permissions.show');
        Route::get('/permissions/{permission}/edit', [PermissionController::class, 'edit'])->name('permissions.edit')
            ->middleware('permission:permissions.update');
        Route::put('/permissions/{permission}', [PermissionController::class, 'update'])->name('permissions.update')
            ->middleware('permission:permissions.update');
        Route::delete('/permissions/{permission}', [PermissionController::class, 'destroy'])->name('permissions.destroy')
            ->middleware('permission:permissions.delete');
    });

    // Modules management
    Route::middleware('permission:permissions.read')->group(function () {
        Route::get('/modules', [ModuleController::class, 'index'])->name('modules.index');
        Route::get('/modules/create', [ModuleController::class, 'create'])->name('modules.create')
            ->middleware('permission:permissions.create');
        Route::post('/modules', [ModuleController::class, 'store'])->name('modules.store')
            ->middleware('permission:permissions.create');
        Route::get('/modules/{module}', [ModuleController::class, 'show'])->name('modules.show');
        Route::get('/modules/{module}/edit', [ModuleController::class, 'edit'])->name('modules.edit')
            ->middleware('permission:permissions.update');
        Route::put('/modules/{module}', [ModuleController::class, 'update'])->name('modules.update')
            ->middleware('permission:permissions.update');
        Route::delete('/modules/{module}', [ModuleController::class, 'destroy'])->name('modules.destroy')
            ->middleware('permissions.delete');
    });
});
