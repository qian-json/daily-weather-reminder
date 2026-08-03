<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Exception;

class UserController extends Controller
{

    public function getAllUsers()
    {
        return User::all();
    }

    public function createNewUser(Request $request)
    {
        $validatedData = $request->validate([
            'email' => 'required|email|unique:users',
            'position_lat' => 'required|numeric',
            'position_lng' => 'required|numeric'
        ]);

        try {
            $user = User::create($validatedData);

            return response()->json(['message' => 'User created successfully!'], 201);
        } catch (Exception $e) {
            // Optionally rollback transaction

            // Handle the error, log it, and return an error message
            return response()->json(['error' => "Failed to create user; {$e->getMessage()}"], 500);
        }
    }
}
