import os
import glob
import re

migrations_dir = "/home/aj/Documents/k7/GAME/pyquest-academy/backend/database/migrations"

# Dictionary mapping table names to their schema definition
schemas = {
    'create_users_table': """
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('role')->default('student'); // super_admin, school_admin, teacher, student
            $table->unsignedBigInteger('school_id')->nullable();
            $table->unsignedBigInteger('class_id')->nullable();
            $table->string('avatar')->nullable();
            $table->string('status')->default('active');
            $table->rememberToken();
            $table->timestamps();
""",
    'create_schools_table': """
            $table->id();
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->text('address')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_classes_table': """
            $table->id();
            $table->unsignedBigInteger('school_id');
            $table->unsignedBigInteger('teacher_id')->nullable();
            $table->string('name');
            $table->string('section')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_worlds_table': """
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->integer('order')->default(0);
            $table->string('icon')->nullable();
            $table->string('theme_color')->nullable();
            $table->string('difficulty')->default('Beginner');
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_levels_table': """
            $table->id();
            $table->unsignedBigInteger('world_id');
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('topic');
            $table->string('game_type');
            $table->integer('order')->default(0);
            $table->string('difficulty')->default('Beginner');
            $table->integer('xp_reward')->default(50);
            $table->integer('coin_reward')->default(10);
            $table->unsignedBigInteger('unlock_level_id')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_games_table': """
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('type');
            $table->string('topic');
            $table->text('description')->nullable();
            $table->string('difficulty')->default('Beginner');
            $table->integer('questions_count')->default(5);
            $table->integer('xp_reward')->default(50);
            $table->integer('coin_reward')->default(10);
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_questions_table': """
            $table->id();
            $table->unsignedBigInteger('game_id')->nullable();
            $table->unsignedBigInteger('world_id')->nullable();
            $table->unsignedBigInteger('level_id')->nullable();
            $table->string('game_type');
            $table->string('topic');
            $table->string('difficulty')->default('Beginner');
            $table->text('question');
            $table->text('code_snippet')->nullable();
            $table->json('options_json')->nullable();
            $table->json('correct_answer_json');
            $table->text('explanation')->nullable();
            $table->integer('xp_reward')->default(10);
            $table->integer('coin_reward')->default(2);
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_student_progress_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('world_id');
            $table->unsignedBigInteger('level_id');
            $table->string('status')->default('in_progress');
            $table->integer('score')->default(0);
            $table->integer('accuracy')->default(0);
            $table->integer('xp_earned')->default(0);
            $table->integer('coins_earned')->default(0);
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
""",
    'create_student_game_attempts_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('game_id');
            $table->integer('score')->default(0);
            $table->integer('accuracy')->default(0);
            $table->integer('xp_earned')->default(0);
            $table->integer('coins_earned')->default(0);
            $table->json('answers_json')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
""",
    'create_wallets_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->integer('xp')->default(0);
            $table->integer('coins')->default(0);
            $table->integer('streak')->default(0);
            $table->integer('current_level')->default(1);
            $table->timestamp('last_played_at')->nullable();
            $table->timestamps();
""",
    'create_achievements_table': """
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('condition_key')->nullable();
            $table->integer('xp_reward')->default(0);
            $table->integer('coin_reward')->default(0);
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_student_achievements_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('achievement_id');
            $table->timestamp('earned_at')->nullable();
            $table->timestamps();
""",
    'create_daily_missions_table': """
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('mission_type');
            $table->integer('target_count')->default(1);
            $table->integer('xp_reward')->default(0);
            $table->integer('coin_reward')->default(0);
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_student_daily_missions_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('daily_mission_id');
            $table->integer('progress')->default(0);
            $table->boolean('is_completed')->default(false);
            $table->timestamp('claimed_at')->nullable();
            $table->timestamps();
""",
    'create_rewards_table': """
            $table->id();
            $table->string('title');
            $table->string('type'); // avatar, theme
            $table->string('icon')->nullable();
            $table->integer('price_coins')->default(0);
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_student_rewards_table': """
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('reward_id');
            $table->timestamp('unlocked_at')->nullable();
            $table->timestamps();
""",
    'create_plans_table': """
            $table->id();
            $table->string('name');
            $table->decimal('price', 8, 2)->default(0.00);
            $table->integer('student_limit')->default(0);
            $table->integer('teacher_limit')->default(0);
            $table->json('features_json')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
""",
    'create_subscriptions_table': """
            $table->id();
            $table->unsignedBigInteger('school_id');
            $table->unsignedBigInteger('plan_id');
            $table->string('status')->default('active');
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('ends_at')->nullable();
            $table->timestamps();
"""
}

# Update the basic 0001_01_01_000000_create_users_table.php too
files = glob.glob(os.path.join(migrations_dir, "*.php"))

for file_path in files:
    filename = os.path.basename(file_path)
    
    for key, schema in schemas.items():
        if key in filename:
            with open(file_path, 'r') as f:
                content = f.read()
            
            # Find the Schema::create block and replace its contents
            pattern = r"Schema::create\('([^']+)', function \(Blueprint \$table\) \{(.*?)\}\);"
            
            def replacer(match):
                table_name = match.group(1)
                return f"Schema::create('{table_name}', function (Blueprint $table) {{\n{schema}        }});"
            
            new_content = re.sub(pattern, replacer, content, flags=re.DOTALL)
            
            with open(file_path, 'w') as f:
                f.write(new_content)
            print(f"Updated {filename}")
