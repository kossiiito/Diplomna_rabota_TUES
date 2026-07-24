package com.example.road_app_dip

import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.Toast
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import com.example.road_app_dip.viewmodel.AuthViewModel
import android.widget.ImageButton


class LoginActivity : AppCompatActivity() {
    private val authViewModel: AuthViewModel by viewModels()


    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_login)

        val emailEditText: EditText = findViewById(R.id.emailEditText)
        val passwordEditText: EditText = findViewById(R.id.passwordEditText)
        val loginButton: Button = findViewById(R.id.loginButton)
        val togglePasswordVisibility: ImageButton = findViewById(R.id.togglePasswordVisibility)
        val registerButton: Button = findViewById(R.id.registerButton)

        var isPasswordVisible = false



        togglePasswordVisibility.setOnClickListener {
            if (isPasswordVisible) {
                passwordEditText.transformationMethod = android.text.method.PasswordTransformationMethod.getInstance()
                togglePasswordVisibility.setImageResource(R.drawable.ic_eye_off)
                isPasswordVisible = false
            } else {
                passwordEditText.transformationMethod = android.text.method.HideReturnsTransformationMethod.getInstance()
                togglePasswordVisibility.setImageResource(R.drawable.ic_eye)
                isPasswordVisible = true
            }
            passwordEditText.setSelection(passwordEditText.text.length)
        }

        loginButton.setOnClickListener {
            val email = emailEditText.text.toString().trim()
            val password = passwordEditText.text.toString().trim()

            authViewModel.loginUser(email, password, this) { success, message ->
                if (success) {
                    Toast.makeText(this, "Login Successful", Toast.LENGTH_SHORT).show()

                    val intent = Intent(this, MainActivity::class.java)
                    startActivity(intent)
                    finish()
                } else {
                    Toast.makeText(this, "Login Failed: $message", Toast.LENGTH_LONG).show()
                }
            }

        }

        registerButton.setOnClickListener {
            val email = emailEditText.text.toString().trim()
            val password = passwordEditText.text.toString().trim()

            authViewModel.registerUser(email, password) { success, message ->
                if (success) {
                    Toast.makeText(this, "Registration Successful", Toast.LENGTH_SHORT).show()
                } else {
                    Toast.makeText(this, "Registration Failed: $message", Toast.LENGTH_LONG).show()
                }
            }
        }
    }
}
